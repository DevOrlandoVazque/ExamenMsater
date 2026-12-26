import {
  EntityProp,
  EntityPropContributorCallback,
  CreateFormPropContributorCallback,
  EditFormPropContributorCallback,
  FormProp,
  ePropType,
  createExtraPropertyValueResolver,
} from '@abp/ng.components/extensible';

import { TenantCreateDto, TenantUpdateDto } from '@abp/ng.tenant-management/proxy';

import { TenantDto } from '@abp/ng.tenant-management/proxy';

import { TimeZoneService } from 'src/app/proxy/commons/dtos/time-zones'; // Ajusta la ruta
import { map } from 'rxjs/operators';

import { inject } from '@angular/core';

export const tenantEntityPropContributor: EntityPropContributorCallback<TenantDto> = propList => {
  propList.addTail(
    EntityProp.create({
      name: 'RfcContribuyente',
      displayName: '::RfcContribuyente',
      type: ePropType.String,
      sortable: false,
      valueResolver: createExtraPropertyValueResolver('RfcContribuyente'),
    }),
  );

  propList.addTail(
    EntityProp.create({
      name: 'RfcRepresentanteLegal',
      displayName: '::RfcRepresentanteLegal',
      type: ePropType.String,
      sortable: false,
      valueResolver: createExtraPropertyValueResolver('RfcRepresentanteLegal'),
    }),
  );

  propList.addTail(
    EntityProp.create({
      name: 'RazonSocial',
      displayName: '::RazonSocial',
      type: ePropType.String,
      sortable: false,
      valueResolver: createExtraPropertyValueResolver('RazonSocial'),
    }),
  );
};

function configureTenantForm(propList: any) {
  const props = propList.toArray();

  const tz = props.find((x: any) => x.name === 'TimeZone');

  (tz as any).type = ePropType.Enum;

  if (tz) {
    (tz as any).type = ePropType.Enum;
    (tz as any).autocomplete = undefined;

    (tz as any).options = (data: any) => {
      const service = data.getInjected(TimeZoneService) as TimeZoneService;

      return service.getList().pipe(
        map(result => {
          const options = (result.items ?? []).map((x: any) => ({
            key: x.displayName!,
            value: x.id!,
          }));

          // Buscar el valor actual del formulario
          const current = data.record?.extraProperties?.TimeZone;

          if (current) {
            const index = options.findIndex(x => x.value === current);

            if (index >= 0) {
              setTimeout(() => {
                data.record.extraProperties.TimeZone = index;
              });
            }
          }

          return options;
        }),
      );
    };
  }

  props.forEach((prop: any) => {
    switch (prop.name) {
      case 'RfcContribuyente':
        prop.displayName = 'RfcContribuyente';
        break;

      case 'RazonSocial':
        prop.displayName = 'RazonSocial';
        break;

      case 'RfcRepresentanteLegal':
        prop.displayName = 'RfcRepresentanteLegal';
        break;

      case 'TimeZone':
        prop.displayName = 'TimeZone';
        break;
    }
  });
}

export const tenantCreateFormContributor: CreateFormPropContributorCallback<
  TenantCreateDto
> = propList => {
  configureTenantForm(propList);
};

export const tenantEditFormContributor: EditFormPropContributorCallback<
  TenantUpdateDto
> = propList => {
  configureTenantForm(propList);
};
