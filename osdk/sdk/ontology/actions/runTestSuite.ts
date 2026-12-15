import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runTestSuite {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    failCount: {
      displayName: 'FailCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastRunAt: {
      displayName: 'LastRunAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    passCount: {
      displayName: 'PassCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    specId: {
      displayName: 'SpecId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    suiteId: {
      displayName: 'SuiteId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    suiteName: {
      displayName: 'SuiteName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    testCount: {
      displayName: 'TestCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Execute a kotoba.test suite against the current geometry and SVG modules, updating pass/fail counts.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly failCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastRunAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly passCount: ActionParam.PrimitiveType<'integer'>;

    readonly specId?: ActionParam.PrimitiveType<'string'> | null;

    readonly suiteId: ActionParam.PrimitiveType<'string'>;

    readonly suiteName: ActionParam.PrimitiveType<'string'>;

    readonly testCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Execute a kotoba.test suite against the current geometry and SVG modules, updating pass/fail counts.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runTestSuite.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runTestSuite.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Execute a kotoba.test suite against the current geometry and SVG modules, updating pass/fail counts.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} [failCount]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastRunAt]
 * @param {ActionParam.PrimitiveType<"integer">} passCount
 * @param {ActionParam.PrimitiveType<"string">} [specId]
 * @param {ActionParam.PrimitiveType<"string">} suiteId
 * @param {ActionParam.PrimitiveType<"string">} suiteName
 * @param {ActionParam.PrimitiveType<"integer">} testCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runTestSuite extends ActionDefinition<runTestSuite.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runTestSuite';
    description: 'Execute a kotoba.test suite against the current geometry and SVG modules, updating pass/fail counts.';
    displayName: 'Run Test Suite';
    modifiedEntities: {
      SealTestSuite: {
        created: true;
        modified: false;
      };
    };
    parameters: runTestSuite.ParamsDefinition;
    rid: 'ri.action.run-test-suite';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-test-suite';

    signatures: runTestSuite.Signatures;
  };
  apiName: 'runTestSuite';
  type: 'action';
  unsanitizedApiName: 'run-test-suite';
  osdkMetadata: typeof $osdkMetadata;
}

export const runTestSuite: runTestSuite = {
  apiName: 'runTestSuite',
  type: 'action',
  unsanitizedApiName: 'run-test-suite',
  osdkMetadata: $osdkMetadata,
};
