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
    blueprintId: {
      displayName: 'BlueprintId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    columnCount: {
      displayName: 'ColumnCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    displayName: {
      displayName: 'DisplayName';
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
    hasDoubleBorder: {
      displayName: 'HasDoubleBorder';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    intendedUse: {
      displayName: 'IntendedUse';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    kindId: {
      displayName: 'KindId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shapeClass: {
      displayName: 'ShapeClass';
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
  };

  /**
   * Register a new seal impression kind with its shape class, border configuration, and intended use case.
   */
  export interface Params {
    readonly blueprintId?: ActionParam.PrimitiveType<'string'> | null;

    readonly columnCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly displayName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasDoubleBorder: ActionParam.PrimitiveType<'boolean'>;

    readonly intendedUse?: ActionParam.PrimitiveType<'string'> | null;

    readonly kindId: ActionParam.PrimitiveType<'string'>;

    readonly shapeClass: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new seal impression kind with its shape class, border configuration, and intended use case.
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
 * Register a new seal impression kind with its shape class, border configuration, and intended use case.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [blueprintId]
 * @param {ActionParam.PrimitiveType<"integer">} [columnCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} displayName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} hasDoubleBorder
 * @param {ActionParam.PrimitiveType<"string">} [intendedUse]
 * @param {ActionParam.PrimitiveType<"string">} kindId
 * @param {ActionParam.PrimitiveType<"string">} shapeClass
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerSealKind extends ActionDefinition<registerSealKind.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerSealKind';
    description: 'Register a new seal impression kind with its shape class, border configuration, and intended use case.';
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
