import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DispenseRecord } from './DispenseRecord.js';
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

export namespace SaleSettlement {
  export type PropertyKeys =
    | 'createdAt'
    | 'dispenseId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'paymentMethod'
    | 'receiptIssued'
    | 'settlementAmount'
    | 'settlementId'
    | 'settlementTimestamp'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly dispenseRecord: $SingleLinkAccessor<DispenseRecord>;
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
    readonly dispenseId: $PropType['string'] | undefined;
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
     *   display name: 'PaymentMethod'
     */
    readonly paymentMethod: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReceiptIssued'
     */
    readonly receiptIssued: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SettlementAmount'
     */
    readonly settlementAmount: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SettlementId'
     */
    readonly settlementId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SettlementTimestamp'
     */
    readonly settlementTimestamp: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SaleSettlement, SaleSettlement.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SaleSettlement.Props = keyof SaleSettlement.Props,
  > = $Osdk.Instance<SaleSettlement, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SaleSettlement.Props = keyof SaleSettlement.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SaleSettlement extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SaleSettlement';
  primaryKeyApiName: 'settlementId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SaleSettlement.ObjectSet;
    props: SaleSettlement.Props;
    linksType: SaleSettlement.Links;
    strictProps: SaleSettlement.StrictProps;
    requiredProps: 'settlementId';
    apiName: 'SaleSettlement';
    description: 'Retail sale settlement record finalizing the fuel transaction including payment and receipt.';
    displayName: 'Sale Settlement';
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
      dispenseRecord: $ObjectMetadata.Link<DispenseRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'settlementId';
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
      dispenseId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'PaymentMethod'
       */
      paymentMethod: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReceiptIssued'
       */
      receiptIssued: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SettlementAmount'
       */
      settlementAmount: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SettlementId'
       */
      settlementId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SettlementTimestamp'
       */
      settlementTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.SaleSettlement';
    status: 'ACTIVE';
    titleProperty: 'settlementId';
    type: 'object';
    visibility: undefined;
  };
}

export const SaleSettlement = {
  type: 'object',
  apiName: 'SaleSettlement',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'settlementId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SaleSettlement',
  },
} satisfies SaleSettlement & { internalDoNotUseMetadata: { rid: string } } as SaleSettlement;
