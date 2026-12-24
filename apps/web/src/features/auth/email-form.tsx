import {
	signInSchema,
	signUpSchema,
} from "@talla-clara/shared/schemas/auth.schema";
import { Button } from "@talla-clara/ui/components/button";
import { FieldError, FieldGroup } from "@talla-clara/ui/components/field";
import { Spinner } from "@talla-clara/ui/components/spinner";
import { useForm } from "@tanstack/react-form";
import { isString } from "es-toolkit";
import { AuthField } from "@/features/auth/auth-field";
import { authenticateEmail } from "@/features/auth/authenticate-email";

interface Props {
	register: boolean;
	onSuccess: () => void;
	onSwitch: () => void;
}

const fieldNames = signUpSchema.keyof().enum;

export function EmailForm({ register, onSuccess, onSwitch }: Props) {
	const form = useForm({
		defaultValues: register
			? { name: "", email: "", password: "" }
			: { email: "", password: "" },
		validators: {
			onSubmit: register ? signUpSchema : signInSchema,
			onSubmitAsync: ({ value }) => authenticateEmail(value, register),
		},
		onSubmit: onSuccess,
	});

	return (
		<form
			className="grid gap-4 text-left"
			noValidate
			onSubmit={(event) => {
				event.preventDefault();
				void form.handleSubmit();
			}}
		>
			<FieldGroup className="gap-4">
				{register && (
					<form.Field name={fieldNames.name}>
						{(field) => (
							<AuthField
								id="auth-name"
								name={field.name}
								label="Nombre"
								type="text"
								autoComplete="name"
								value={field.state.value}
								errors={field.state.meta.errors}
								isValid={field.state.meta.isValid}
								onBlur={field.handleBlur}
								onChange={field.handleChange}
							/>
						)}
					</form.Field>
				)}

				<form.Field name={fieldNames.email}>
					{(field) => (
						<AuthField
							id="auth-email"
							name={field.name}
							label="Correo electrónico"
							type="email"
							autoComplete="email"
							value={field.state.value}
							errors={field.state.meta.errors}
							isValid={field.state.meta.isValid}
							onBlur={field.handleBlur}
							onChange={field.handleChange}
						/>
					)}
				</form.Field>

				<form.Field name={fieldNames.password}>
					{(field) => (
						<AuthField
							id="auth-password"
							name={field.name}
							label="Contraseña"
							type="password"
							autoComplete={register ? "new-password" : "current-password"}
							value={field.state.value}
							errors={field.state.meta.errors}
							isValid={field.state.meta.isValid}
							onBlur={field.handleBlur}
							onChange={field.handleChange}
						/>
					)}
				</form.Field>
			</FieldGroup>
			<form.Subscribe selector={(state) => state.errorMap.onSubmit}>
				{(error) => isString(error) && <FieldError>{error}</FieldError>}
			</form.Subscribe>
			<form.Subscribe selector={(state) => state.isSubmitting}>
				{(isSubmitting) => (
					<>
						<Button
							type="submit"
							className="h-12 rounded-xl text-base"
							disabled={isSubmitting}
						>
							{isSubmitting && <Spinner />}
							{register ? "Crear cuenta" : "Iniciar sesión"}
						</Button>
						<Button
							type="button"
							variant="link"
							disabled={isSubmitting}
							onClick={onSwitch}
						>
							{register ? "Ya tengo cuenta" : "Crear cuenta"}
						</Button>
					</>
				)}
			</form.Subscribe>
		</form>
	);
}
