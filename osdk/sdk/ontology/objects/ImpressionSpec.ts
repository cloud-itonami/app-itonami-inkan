import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SealKind } from './SealKind.js';
import type { SealGeometry } from './SealGeometry.js';
import type { SealTestSuite } from './SealTestSuite.js';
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

export namespace ImpressionSpec {
  export type PropertyKeys =
    | 'borderMm'
    | 'colorHex'
    | 'createdAt'
    | 'dateValue'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'innerText'
    | 'kindId'
    | 'primaryText'
    | 'sizeMm'
    | 'specId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly geometries: SealGeometry.ObjectSet;
    readonly kind: $SingleLinkAccessor<SealKind>;
    readonly testSuites: SealTestSuite.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BorderMm'
     */
    readonly borderMm: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ColorHex'
     */
    readonly colorHex: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DateValue'
     */
    readonly dateValue: $PropType['string'] | undefined;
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
     *   display name: 'InnerText'
     */
    readonly innerText: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'KindId'
     */
    readonly kindId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PrimaryText'
     */
    readonly primaryText: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SizeMm'
     */
    readonly sizeMm: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SpecId'
     */
    readonly specId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<ImpressionSpec, ImpressionSpec.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ImpressionSpec.Props = keyof ImpressionSpec.Props,
  > = $Osdk.Instance<ImpressionSpec, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ImpressionSpec.Props = keyof ImpressionSpec.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ImpressionSpec extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ImpressionSpec';
  primaryKeyApiName: 'specId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ImpressionSpec.ObjectSet;
    props: ImpressionSpec.Props;
    linksType: ImpressionSpec.Links;
    strictProps: ImpressionSpec.StrictProps;
    requiredProps: 'specId';
    apiName: 'ImpressionSpec';
    description: 'A concrete typesetting specification combining a seal kind with text, dimensions, color, and rendering parameters.';
    displayName: 'Impression Specification';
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
      geometries: $ObjectMetadata.Link<SealGeometry, true>;
      kind: $ObjectMetadata.Link<SealKind, false>;
      testSuites: $ObjectMetadata.Link<SealTestSuite, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'specId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BorderMm'
       */
      borderMm: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ColorHex'
       */
      colorHex: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DateValue'
       */
      dateValue: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'InnerText'
       */
      innerText: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'KindId'
       */
      kindId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PrimaryText'
       */
      primaryText: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SizeMm'
       */
      sizeMm: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SpecId'
       */
      specId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.ImpressionSpec';
    status: 'ACTIVE';
    titleProperty: 'specId';
    type: 'object';
    visibility: undefined;
  };
}

export const ImpressionSpec = {
  type: 'object',
  apiName: 'ImpressionSpec',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'specId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ImpressionSpec',
  },
} satisfies ImpressionSpec & { internalDoNotUseMetadata: { rid: string } } as ImpressionSpec;
