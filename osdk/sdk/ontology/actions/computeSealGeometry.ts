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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    cellCount: {
      displayName: 'CellCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    outerRadiusMm: {
      displayName: 'OuterRadiusMm';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sideLengthMm: {
      displayName: 'SideLengthMm';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    textEndAngle: {
      displayName: 'TextEndAngle';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    textStartAngle: {
      displayName: 'TextStartAngle';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Compute geometric parameters (cell grid, arc paths, text placement) for a given impression specification.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly cellCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly innerRadiusMm: ActionParam.PrimitiveType<'double'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly outerRadiusMm: ActionParam.PrimitiveType<'double'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sideLengthMm?: ActionParam.PrimitiveType<'double'> | null;

    readonly textEndAngle?: ActionParam.PrimitiveType<'double'> | null;

    readonly textStartAngle?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Compute geometric parameters (cell grid, arc paths, text placement) for a given impression specification.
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
 * Compute geometric parameters (cell grid, arc paths, text placement) for a given impression specification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"integer">} cellCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} innerRadiusMm
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"double">} outerRadiusMm
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} [sideLengthMm]
 * @param {ActionParam.PrimitiveType<"double">} [textEndAngle]
 * @param {ActionParam.PrimitiveType<"double">} [textStartAngle]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface computeSealGeometry extends ActionDefinition<computeSealGeometry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computeSealGeometry';
    description: 'Compute geometric parameters (cell grid, arc paths, text placement) for a given impression specification.';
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
