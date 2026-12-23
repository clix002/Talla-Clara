import {
	signInSchema,
	signUpSchema,
} from "@talla-clara/shared/schemas/auth.schema";
import { Button } from "@talla-clara/ui/components/button";
import {
	Field,
	FieldError,
	FieldGroup,
	FieldLabel,
} from "@talla-clara/ui/components/field";
import { Input } from "@talla-clara/ui/components/input";
import { Spinner } from "@talla-clara/ui/components/spinner";
import { useForm } from "@tanstack/react-form";
import { isString } from "es-toolkit";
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
						{(field) => {
							const invalid = !field.state.meta.isValid;
							return (
								<Field data-invalid={invalid} className="gap-1.5">
									<FieldLabel htmlFor="auth-name">Nombre</FieldLabel>
									<Input
										id="auth-name"
										className="h-11"
										name={field.name}
										type="text"
										autoComplete="name"
										value={field.state.value}
										onBlur={field.handleBlur}
										onChange={(event) => field.handleChange(event.target.value)}
										aria-invalid={invalid}
										aria-describedby={invalid ? "auth-name-error" : undefined}
										required
									/>
									{invalid && (
										<FieldError
											id="auth-name-error"
											errors={field.state.meta.errors}
										/>
									)}
								</Field>
							);
						}}
					</form.Field>
				)}

				<form.Field name={fieldNames.email}>
					{(field) => {
						const invalid = !field.state.meta.isValid;
						return (
							<Field data-invalid={invalid} className="gap-1.5">
								<FieldLabel htmlFor="auth-email">Correo electrónico</FieldLabel>
								<Input
									id="auth-email"
									className="h-11"
									name={field.name}
									type="email"
									autoComplete="email"
									value={field.state.value}
									onBlur={field.handleBlur}
									onChange={(event) => field.handleChange(event.target.value)}
									aria-invalid={invalid}
									aria-describedby={invalid ? "auth-email-error" : undefined}
									required
								/>
								{invalid && (
									<FieldError
										id="auth-email-error"
										errors={field.state.meta.errors}
									/>
								)}
							</Field>
						);
					}}
				</form.Field>

				<form.Field name={fieldNames.password}>
					{(field) => {
						const invalid = !field.state.meta.isValid;
						return (
							<Field data-invalid={invalid} className="gap-1.5">
								<FieldLabel htmlFor="auth-password">Contraseña</FieldLabel>
								<Input
									id="auth-password"
									className="h-11"
									name={field.name}
									type="password"
									autoComplete={register ? "new-password" : "current-password"}
									value={field.state.value}
									onBlur={field.handleBlur}
									onChange={(event) => field.handleChange(event.target.value)}
									aria-invalid={invalid}
									aria-describedby={invalid ? "auth-password-error" : undefined}
									required
								/>
								{invalid && (
									<FieldError
										id="auth-password-error"
										errors={field.state.meta.errors}
									/>
								)}
							</Field>
						);
					}}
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
