"use client";
import { type ComponentProps, type ReactNode } from "react";
import {
  Field,
  ComboBox,
  SelectField,
  PasswordField,
  type FieldProps,
  type SelectFieldProps,
  type ComboBoxProps,
} from "../fields";
import { Switch } from "./switch";

type Named<Key extends string> = {
  name: Key;
  wide?: boolean;
  hidden?: boolean;
};
export type FieldDefinition<Key extends string = string> = Named<Key> &
  (
    | ({ kind?: "input" } & FieldProps)
    | ({ kind: "password" } & ComponentProps<typeof PasswordField>)
    | ({ kind: "select" } & SelectFieldProps)
    | ({ kind: "combo" } & ComboBoxProps<string>)
    | ({ kind: "multiselect" } & ComboBoxProps<string, true>)
    | ({ kind: "switch" } & ComponentProps<typeof Switch>)
    | { kind: "custom"; render: () => ReactNode }
  );
export type FormFieldsProps<Key extends string = string> = {
  fields: readonly FieldDefinition<Key>[];
  columns?: 1 | 2 | 3 | 4;
  className?: string;
};
function Control({ item }: { item: FieldDefinition }) {
  switch (item.kind) {
    case "custom":
      return item.render();
    case "combo": {
      const { kind, ...rest } = item;
      return <ComboBox {...rest} />;
    }
    case "multiselect": {
      const { kind, ...rest } = item;
      return <ComboBox {...rest} multiple />;
    }
    case "select": {
      const { kind, ...rest } = item;
      return <SelectField {...rest} />;
    }
    case "password": {
      const { kind, ...rest } = item;
      return <PasswordField {...rest} />;
    }
    case "switch": {
      const { kind, ...rest } = item;
      return (
        <label className="row between">
          {item.label}
          <Switch {...rest} />
        </label>
      );
    }
    default: {
      const { kind, ...rest } = item;
      return <Field {...rest} />;
    }
  }
}
export function FormFields<Key extends string>({
  fields,
  columns = 1,
  className = "",
}: FormFieldsProps<Key>) {
  return (
    <div className={"ds-fields " + className} data-columns={columns}>
      {fields.map(({ wide, hidden, ...item }) =>
        hidden ? null : (
          <div key={item.name} data-wide={wide || undefined}>
            <Control item={item} />
          </div>
        ),
      )}
    </div>
  );
}
