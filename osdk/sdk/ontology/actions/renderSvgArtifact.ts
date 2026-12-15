import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace renderSvgArtifact {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artifactId: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    geometryId: {
      displayName: 'GeometryId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    heightPx: {
      displayName: 'HeightPx';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    renderedAt: {
      displayName: 'RenderedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    rendererVersion: {
      displayName: 'RendererVersion';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    svgContent: {
      displayName: 'SvgContent';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    widthPx: {
      displayName: 'WidthPx';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Render a seal impression specification into an SVG document using the computed geometry.
   */
  export interface Params {
    readonly artifactId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly geometryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly heightPx: ActionParam.PrimitiveType<'integer'>;

    readonly renderedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly rendererVersion?: ActionParam.PrimitiveType<'string'> | null;

    readonly svgContent: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly widthPx: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Render a seal impression specification into an SVG document using the computed geometry.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: renderSvgArtifact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<renderSvgArtifact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Render a seal impression specification into an SVG document using the computed geometry.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} artifactId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [geometryId]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} heightPx
 * @param {ActionParam.PrimitiveType<"timestamp">} [renderedAt]
 * @param {ActionParam.PrimitiveType<"string">} [rendererVersion]
 * @param {ActionParam.PrimitiveType<"string">} svgContent
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} widthPx
 */
export interface renderSvgArtifact extends ActionDefinition<renderSvgArtifact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'renderSvgArtifact';
    description: 'Render a seal impression specification into an SVG document using the computed geometry.';
    displayName: 'Render SVG Artifact';
    modifiedEntities: {
      SvgArtifact: {
        created: true;
        modified: false;
      };
    };
    parameters: renderSvgArtifact.ParamsDefinition;
    rid: 'ri.action.render-svg-artifact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'render-svg-artifact';

    signatures: renderSvgArtifact.Signatures;
  };
  apiName: 'renderSvgArtifact';
  type: 'action';
  unsanitizedApiName: 'render-svg-artifact';
  osdkMetadata: typeof $osdkMetadata;
}

export const renderSvgArtifact: renderSvgArtifact = {
  apiName: 'renderSvgArtifact',
  type: 'action',
  unsanitizedApiName: 'render-svg-artifact',
  osdkMetadata: $osdkMetadata,
};
