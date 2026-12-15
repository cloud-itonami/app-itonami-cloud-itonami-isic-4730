import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FuelSaleIntake } from './FuelSaleIntake.js';
import type { SaleSettlement } from './SaleSettlement.js';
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

export namespace DispenseRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'dispenseId'
    | 'dispenseTimestamp'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'intakeId'
    | 'meteredVolumeLitres'
    | 'pumpId'
    | 'totalAmount'
    | 'unitPricePerLitre'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly intake: $SingleLinkAccessor<FuelSaleIntake>;
    readonly settlements: SaleSettlement.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DispenseId'
     */
    readonly dispenseId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'DispenseTimestamp'
     */
    readonly dispenseTimestamp: $PropType['timestamp'] | undefined;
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
     *   display name: 'IntakeId'
     */
    readonly intakeId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MeteredVolumeLitres'
     */
    readonly meteredVolumeLitres: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PumpId'
     */
    readonly pumpId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalAmount'
     */
    readonly totalAmount: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UnitPricePerLitre'
     */
    readonly unitPricePerLitre: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<DispenseRecord, DispenseRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DispenseRecord.Props = keyof DispenseRecord.Props,
  > = $Osdk.Instance<DispenseRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DispenseRecord.Props = keyof DispenseRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DispenseRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DispenseRecord';
  primaryKeyApiName: 'dispenseId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DispenseRecord.ObjectSet;
    props: DispenseRecord.Props;
    linksType: DispenseRecord.Links;
    strictProps: DispenseRecord.StrictProps;
    requiredProps: 'dispenseId';
    apiName: 'DispenseRecord';
    description: 'Record of fuel dispensed through the pump, including metered volume and price calculation.';
    displayName: 'Dispense Record';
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
      intake: $ObjectMetadata.Link<FuelSaleIntake, false>;
      settlements: $ObjectMetadata.Link<SaleSettlement, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'dispenseId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DispenseId'
       */
      dispenseId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DispenseTimestamp'
       */
      dispenseTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'IntakeId'
       */
      intakeId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MeteredVolumeLitres'
       */
      meteredVolumeLitres: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PumpId'
       */
      pumpId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalAmount'
       */
      totalAmount: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UnitPricePerLitre'
       */
      unitPricePerLitre: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.DispenseRecord';
    status: 'ACTIVE';
    titleProperty: 'dispenseId';
    type: 'object';
    visibility: undefined;
  };
}

export const DispenseRecord = {
  type: 'object',
  apiName: 'DispenseRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'dispenseId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DispenseRecord',
  },
} satisfies DispenseRecord & { internalDoNotUseMetadata: { rid: string } } as DispenseRecord;
