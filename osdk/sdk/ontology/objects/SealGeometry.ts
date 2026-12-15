import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ImpressionSpec } from './ImpressionSpec.js';
import type { SvgArtifact } from './SvgArtifact.js';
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

export namespace SealGeometry {
  export type PropertyKeys =
    | 'cellCount'
    | 'cellHeightMm'
    | 'cellWidthMm'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'geometryId'
    | 'governanceStatus'
    | 'innerRadiusMm'
    | 'outerRadiusMm'
    | 'specId'
    | 'textPositions'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly artifacts: SvgArtifact.ObjectSet;
    readonly spec: $SingleLinkAccessor<ImpressionSpec>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CellCount'
     */
    readonly cellCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CellHeightMm'
     */
    readonly cellHeightMm: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CellWidthMm'
     */
    readonly cellWidthMm: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'GeometryId'
     */
    readonly geometryId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InnerRadiusMm'
     */
    readonly innerRadiusMm: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OuterRadiusMm'
     */
    readonly outerRadiusMm: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SpecId'
     */
    readonly specId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TextPositions'
     */
    readonly textPositions: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SealGeometry, SealGeometry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SealGeometry.Props = keyof SealGeometry.Props,
  > = $Osdk.Instance<SealGeometry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SealGeometry.Props = keyof SealGeometry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SealGeometry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SealGeometry';
  primaryKeyApiName: 'geometryId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SealGeometry.ObjectSet;
    props: SealGeometry.Props;
    linksType: SealGeometry.Links;
    strictProps: SealGeometry.StrictProps;
    requiredProps: 'geometryId';
    apiName: 'SealGeometry';
    description: 'Computed geometric data for a seal impression, produced by the inkan.geometry module independent of any renderer.';
    displayName: 'Seal Geometry';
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
      artifacts: $ObjectMetadata.Link<SvgArtifact, true>;
      spec: $ObjectMetadata.Link<ImpressionSpec, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'geometryId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CellCount'
       */
      cellCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CellHeightMm'
       */
      cellHeightMm: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CellWidthMm'
       */
      cellWidthMm: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'GeometryId'
       */
      geometryId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InnerRadiusMm'
       */
      innerRadiusMm: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OuterRadiusMm'
       */
      outerRadiusMm: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SpecId'
       */
      specId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TextPositions'
       */
      textPositions: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.SealGeometry';
    status: 'ACTIVE';
    titleProperty: 'geometryId';
    type: 'object';
    visibility: undefined;
  };
}

export const SealGeometry = {
  type: 'object',
  apiName: 'SealGeometry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'geometryId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SealGeometry',
  },
} satisfies SealGeometry & { internalDoNotUseMetadata: { rid: string } } as SealGeometry;
