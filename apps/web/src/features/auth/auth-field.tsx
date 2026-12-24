import {
	Field,
	FieldError,
	FieldLabel,
} from "@talla-clara/ui/components/field";
import { Input } from "@talla-clara/ui/components/input";
import type { ComponentProps } from "react";

interface AuthFieldProps {
	id: string;
	name: string;
	label: string;
	type: "text" | "email" | "password";
	autoComplete: string;
	value: string;
	errors: ComponentProps<typeof FieldError>["errors"];
	isValid: boolean;
	onBlur: () => void;
	onChange: (value: string) => void;
}

export function AuthField({
	id,
	name,
	label,
	type,
	autoComplete,
	value,
	errors,
	isValid,
	onBlur,
	onChange,
}: AuthFieldProps) {
	const invalid = !isValid;
	const errorId = `${id}-error`;
	return (
		<Field data-invalid={invalid} className="gap-1.5">
			<FieldLabel htmlFor={id}>{label}</FieldLabel>
			<Input
				id={id}
				className="h-11"
				name={name}
				type={type}
				autoComplete={autoComplete}
				value={value}
				onBlur={onBlur}
				onChange={(event) => onChange(event.target.value)}
				aria-invalid={invalid}
				aria-describedby={invalid ? errorId : undefined}
				required
			/>
			{invalid && <FieldError id={errorId} errors={errors} />}
		</Field>
	);
}
