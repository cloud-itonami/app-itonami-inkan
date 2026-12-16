import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerSealKind {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    displayNameJa: {
      displayName: 'DisplayNameJa';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    intendedUse: {
      displayName: 'IntendedUse';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isDoubleRing: {
      displayName: 'IsDoubleRing';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    kindLabel: {
      displayName: 'KindLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    maxSizeMm: {
      displayName: 'MaxSizeMm';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    minSizeMm: {
      displayName: 'MinSizeMm';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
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
   * Register a new seal impression type with its geometric constraints, intended use, and size bounds.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly displayNameJa: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intendedUse: ActionParam.PrimitiveType<'string'>;

    readonly isDoubleRing?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly kindLabel: ActionParam.PrimitiveType<'string'>;

    readonly maxSizeMm?: ActionParam.PrimitiveType<'double'> | null;

    readonly minSizeMm?: ActionParam.PrimitiveType<'double'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new seal impression type with its geometric constraints, intended use, and size bounds.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerSealKind.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerSealKind.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new seal impression type with its geometric constraints, intended use, and size bounds.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} displayNameJa
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} intendedUse
 * @param {ActionParam.PrimitiveType<"boolean">} [isDoubleRing]
 * @param {ActionParam.PrimitiveType<"string">} kindLabel
 * @param {ActionParam.PrimitiveType<"double">} [maxSizeMm]
 * @param {ActionParam.PrimitiveType<"double">} [minSizeMm]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerSealKind extends ActionDefinition<registerSealKind.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerSealKind';
    description: 'Register a new seal impression type with its geometric constraints, intended use, and size bounds.';
    displayName: 'Register Seal Kind';
    modifiedEntities: {
      SealKind: {
        created: true;
        modified: false;
      };
    };
    parameters: registerSealKind.ParamsDefinition;
    rid: 'ri.action.register-seal-kind';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-seal-kind';

    signatures: registerSealKind.Signatures;
  };
  apiName: 'registerSealKind';
  type: 'action';
  unsanitizedApiName: 'register-seal-kind';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerSealKind: registerSealKind = {
  apiName: 'registerSealKind',
  type: 'action',
  unsanitizedApiName: 'register-seal-kind',
  osdkMetadata: $osdkMetadata,
};
