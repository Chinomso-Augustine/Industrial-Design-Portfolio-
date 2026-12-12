import { ClampToEdgeWrapping, NoColorSpace, Object3D, RepeatWrapping, SRGBColorSpace, TextureLoader } from 'three';
import { Rhino3dmLoader } from 'three/addons/loaders/3DMLoader.js';

const textureProperties = {
  Bump: 'bumpMap',
  Diffuse: 'map',
  PBR_BaseColor: 'map',
  PBR_Emission: 'emissiveMap',
};

export default class RhinoLoader extends Rhino3dmLoader {
  constructor(manager, { worldBoxTextures = false } = {}) {
    super(manager);
    this.worldBoxTextures = worldBoxTextures;
    this.textureLoader = new TextureLoader(manager);
    this.textureCache = new Map();
  }

  _createMaterial(source, environment) {
    if (!this.worldBoxTextures) return super._createMaterial(source, environment);

    if (!source) {
      const material = super._createMaterial(source, environment);
      material.metalness = 0;
      return material;
    }

    const otherTextures = source.textures.filter(({ type }) => !textureProperties[type]);
    const material = super._createMaterial({ ...source, textures: otherTextures }, environment);
    material.color.convertSRGBToLinear();
    material.emissive.convertSRGBToLinear();
    material.specularColor.convertSRGBToLinear();

    for (const texture of source.textures) {
      const property = textureProperties[texture.type];
      if (!property || !texture.image) continue;
      const colorSpace = property === 'bumpMap' ? NoColorSpace : SRGBColorSpace;
      material[property] = this.loadTexture(texture, colorSpace);
    }

    if (source.name === 'Clear Glass' && source.pbrSupported && source.pbr.opacity === 0) {
      material.transmission = 1;
      material.opacity = 1;
      material.transparent = false;
      material.ior = source.pbr.opacityIOR;
      material.roughness = source.pbr.opacityRoughness;
    }

    return material;
  }

  loadTexture({ image, repeat, wrapU, wrapV }, colorSpace) {
    if (!this.textureCache.has(image)) this.textureCache.set(image, new Map());
    const variants = this.textureCache.get(image);
    const key = [colorSpace, ...repeat, wrapU, wrapV].join(':');
    if (!variants.has(key)) {
      const url = image.replace(/^data:image\/png;base64,(?=\/9j\/)/, 'data:image/jpeg;base64,');
      const texture = this.textureLoader.load(url);
      texture.colorSpace = colorSpace;
      texture.repeat.fromArray(repeat);
      texture.wrapS = wrapU === 0 ? RepeatWrapping : ClampToEdgeWrapping;
      texture.wrapT = wrapV === 0 ? RepeatWrapping : ClampToEdgeWrapping;
      variants.set(key, texture);
    }
    return variants.get(key);
  }

  _createGeometry(data) {
    const references = data.objects.filter((object) => object.objectType === 'InstanceReference');
    if (!references.some((reference) => reference.attributes.isInstanceDefinitionObject)) {
      return super._createGeometry(data);
    }

    const referencesById = new Map(references.map((reference) => [reference.attributes.id, reference]));
    const definitions = new Map();
    const partsById = new Map();
    const geometry = [];

    // Let Three.js convert the geometry and materials, then assemble the block hierarchy here.
    for (const object of data.objects) {
      const { attributes, objectType } = object;
      if (objectType === 'InstanceReference') continue;
      if (objectType === 'InstanceDefinition') {
        definitions.set(attributes.id, attributes.objectIds);
      } else if (attributes.isInstanceDefinitionObject) {
        partsById.set(attributes.id, null);
        geometry.push({ ...object, attributes: { ...attributes, isInstanceDefinitionObject: false } });
      } else {
        geometry.push(object);
      }
    }

    const model = super._createGeometry({ ...data, objects: geometry });
    for (const child of [...model.children]) {
      const id = child.userData.attributes?.id;
      if (!partsById.has(id)) continue;
      partsById.set(id, child);
      model.remove(child);
    }

    const activeDefinitions = new Set();
    function createInstance(reference) {
      const { attributes, geometry } = reference;
      const definitionId = geometry.parentIdefId;
      const partIds = definitions.get(definitionId);
      if (!partIds || activeDefinitions.has(definitionId)) return;

      const instance = new Object3D();
      instance.userData.attributes = attributes;
      instance.visible = attributes.visible !== false && data.layers[attributes.layerIndex]?.visible !== false;
      // Keep the local matrix intact so each ancestor's rotation and scale are applied in order.
      instance.matrixAutoUpdate = false;
      instance.matrix.set(...geometry.xform.array);
      instance.matrixWorldNeedsUpdate = true;

      activeDefinitions.add(definitionId);
      for (const id of partIds) {
        const nested = referencesById.get(id);
        const part = nested ? createInstance(nested) : partsById.get(id)?.clone();
        if (part) instance.add(part);
      }
      activeDefinitions.delete(definitionId);
      return instance;
    }

    for (const reference of references) {
      if (reference.attributes.isInstanceDefinitionObject) continue;
      const instance = createInstance(reference);
      if (instance) model.add(instance);
    }

    return model;
  }
}
