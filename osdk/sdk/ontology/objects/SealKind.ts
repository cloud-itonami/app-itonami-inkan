import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ImpressionSpec } from './ImpressionSpec.js';
import type { BlueprintRecord } from './BlueprintRecord.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace SealKind {
  export type PropertyKeys =
    | 'blueprintId'
    | 'columnCount'
    | 'createdAt'
    | 'displayName'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'hasDoubleBorder'
    | 'intendedUse'
    | 'kindId'
    | 'shapeClass'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly blueprint: $SingleLinkAccessor<BlueprintRecord>;
    readonly specifications: ImpressionSpec.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BlueprintId'
     */
    readonly blueprintId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ColumnCount'
     */
    readonly columnCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DisplayName'
     */
    readonly displayName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HasDoubleBorder'
     */
    readonly hasDoubleBorder: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IntendedUse'
     */
    readonly intendedUse: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'KindId'
     */
    readonly kindId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ShapeClass'
     */
    readonly shapeClass: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<SealKind, SealKind.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SealKind.Props = keyof SealKind.Props,
  > = $Osdk.Instance<SealKind, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SealKind.Props = keyof SealKind.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SealKind extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SealKind';
  primaryKeyApiName: 'kindId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SealKind.ObjectSet;
    props: SealKind.Props;
    linksType: SealKind.Links;
    strictProps: SealKind.StrictProps;
    requiredProps: 'kindId';
    apiName: 'SealKind';
    description: 'A registered seal impression type (e.g. round-vertical, round-corporate, square-1) with its geometric classification and intended use case.';
    displayName: 'Inkan Kind';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      blueprint: $ObjectMetadata.Link<BlueprintRecord, false>;
      specifications: $ObjectMetadata.Link<ImpressionSpec, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'kindId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BlueprintId'
       */
      blueprintId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ColumnCount'
       */
      columnCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DisplayName'
       */
      displayName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HasDoubleBorder'
       */
      hasDoubleBorder: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IntendedUse'
       */
      intendedUse: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'KindId'
       */
      kindId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShapeClass'
       */
      shapeClass: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.SealKind';
    status: 'ACTIVE';
    titleProperty: 'kindId';
    type: 'object';
    visibility: undefined;
  };
}

export const SealKind = {
  type: 'object',
  apiName: 'SealKind',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'kindId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SealKind',
  },
} satisfies SealKind & { internalDoNotUseMetadata: { rid: string } } as SealKind;
