import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace computeSealGeometry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cellCount: {
      displayName: 'CellCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    cellHeightMm: {
      displayName: 'CellHeightMm';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    cellWidthMm: {
      displayName: 'CellWidthMm';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    innerRadiusMm: {
      displayName: 'InnerRadiusMm';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    outerRadiusMm: {
      displayName: 'OuterRadiusMm';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    specId: {
      displayName: 'SpecId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    textPositions: {
      displayName: 'TextPositions';
      multiplicity: false;
      nullable: true;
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
  };

  /**
   * Trigger geometry computation for an impression specification, producing cell layout and text positions.
   */
  export interface Params {
    readonly cellCount: ActionParam.PrimitiveType<'integer'>;

    readonly cellHeightMm?: ActionParam.PrimitiveType<'double'> | null;

    readonly cellWidthMm?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly geometryId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly innerRadiusMm: ActionParam.PrimitiveType<'double'>;

    readonly outerRadiusMm: ActionParam.PrimitiveType<'double'>;

    readonly specId?: ActionParam.PrimitiveType<'string'> | null;

    readonly textPositions?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Trigger geometry computation for an impression specification, producing cell layout and text positions.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: computeSealGeometry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<computeSealGeometry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Trigger geometry computation for an impression specification, producing cell layout and text positions.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} cellCount
 * @param {ActionParam.PrimitiveType<"double">} [cellHeightMm]
 * @param {ActionParam.PrimitiveType<"double">} [cellWidthMm]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} geometryId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} innerRadiusMm
 * @param {ActionParam.PrimitiveType<"double">} outerRadiusMm
 * @param {ActionParam.PrimitiveType<"string">} [specId]
 * @param {ActionParam.PrimitiveType<"string">} [textPositions]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface computeSealGeometry extends ActionDefinition<computeSealGeometry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computeSealGeometry';
    description: 'Trigger geometry computation for an impression specification, producing cell layout and text positions.';
    displayName: 'Compute Seal Geometry';
    modifiedEntities: {
      SealGeometry: {
        created: true;
        modified: false;
      };
    };
    parameters: computeSealGeometry.ParamsDefinition;
    rid: 'ri.action.compute-seal-geometry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compute-seal-geometry';

    signatures: computeSealGeometry.Signatures;
  };
  apiName: 'computeSealGeometry';
  type: 'action';
  unsanitizedApiName: 'compute-seal-geometry';
  osdkMetadata: typeof $osdkMetadata;
}

export const computeSealGeometry: computeSealGeometry = {
  apiName: 'computeSealGeometry',
  type: 'action',
  unsanitizedApiName: 'compute-seal-geometry',
  osdkMetadata: $osdkMetadata,
};
