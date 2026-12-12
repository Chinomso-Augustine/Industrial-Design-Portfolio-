import { ShaderChunk } from 'three';

const positionVarying = 'varying vec3 vRhinoPosition;';
const boxProjection = /* glsl */`
  ${positionVarying}

  uniform mat3 mapTransform;
  uniform mat3 bumpMapTransform;
  uniform mat3 emissiveMapTransform;

  vec2 rhinoBoxUV(vec3 position) {
    vec3 normal = cross(dFdx(vRhinoPosition), dFdy(vRhinoPosition));
    vec3 axis = abs(normal);
    if (axis.x >= axis.y && axis.x >= axis.z) return position.yz;
    if (axis.y >= axis.z) return position.xz;
    return position.xy;
  }
`;

function projectTexture(chunk, transform, varying) {
  const uv = `(${transform} * vec3(rhinoBoxUV(vRhinoPosition), 1.0)).xy`;
  return chunk.replaceAll(varying, uv);
}

const projectedBumpMap = projectTexture(
  ShaderChunk.bumpmap_pars_fragment
    .replace('dFdx( vBumpMapUv )', '(bumpMapTransform * vec3(rhinoBoxUV(dFdx(vRhinoPosition)), 0.0)).xy')
    .replace('dFdy( vBumpMapUv )', '(bumpMapTransform * vec3(rhinoBoxUV(dFdy(vRhinoPosition)), 0.0)).xy'),
  'bumpMapTransform',
  'vBumpMapUv',
);

export function applyWorldBoxTextures(model, origin, anisotropy) {
  const configured = new Set();
  model.traverseVisible((object) => {
    if (!object.isMesh) return;
    const material = object.material;
    if (configured.has(material) || !(material.map || material.bumpMap || material.emissiveMap)) return;
    configured.add(material);
    if (material.bumpMap) material.bumpMap.anisotropy = anisotropy;

    material.onBeforeCompile = (shader) => {
      // Restore the file's origin after the viewer centers the model for its camera.
      shader.uniforms.rhinoProjectionOrigin = { value: origin };
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', `#include <common>\n${positionVarying}\nuniform vec3 rhinoProjectionOrigin;`)
        .replace('#include <project_vertex>', `#include <project_vertex>\n  vRhinoPosition = (modelMatrix * vec4(transformed, 1.0)).xyz + rhinoProjectionOrigin;`);
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', `#include <common>\n${boxProjection}`)
        .replace('#include <map_fragment>', projectTexture(ShaderChunk.map_fragment, 'mapTransform', 'vMapUv'))
        .replace('#include <bumpmap_pars_fragment>', projectedBumpMap)
        .replace('#include <emissivemap_fragment>', projectTexture(ShaderChunk.emissivemap_fragment, 'emissiveMapTransform', 'vEmissiveMapUv'));
    };
  });
}
