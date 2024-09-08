"use client";

import { useEffect } from "react";
import { useForm, SubmitHandler, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  FormContainer,
  FormInput,
  FormQuestion,
  SignUpHeading,
  SignUpContainer,
  SubmitText,
  LoadingButton,
} from "@/components/auth/form";

import {
  SignUpUserInput,
  SignUpUserSchema,
} from "@/lib/validations/user.schema";
import { apiSignUpUser } from "@/lib/requests";
import { useAuthStore } from "@/store/auth-store";
import { handleApiError } from "@/lib/api-error";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function Page() {
  const store = useAuthStore();
  const router = useRouter();

  const methods = useForm<SignUpUserInput>({
    resolver: zodResolver(SignUpUserSchema),
  });

  const {
    reset,
    handleSubmit,
    formState: { isSubmitSuccessful },
  } = methods;

  useEffect(() => {
    if (isSubmitSuccessful) {
      reset();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSubmitSuccessful]);

  async function RegisterUserFunction(credentials: SignUpUserInput) {
    store.setRequestLoading(true);
    try {
      const user = await apiSignUpUser(JSON.stringify(credentials));
      store.setAuthUser(user);
      toast.success("Signed up successfully");
      return router.push("/sign-in");
    } catch (error: any) {
      if (error instanceof Error) {
        handleApiError(error);
      } else {
        toast.error(error.message);
        console.log("Error message:", error.message);
      }
    } finally {
      store.setRequestLoading(false);
    }
  }

  const onSubmitHandler: SubmitHandler<SignUpUserInput> = (values) => {
    RegisterUserFunction(values);
  };

  return (
    <FormContainer>
      <FormProvider {...methods}>
        <form
          onSubmit={handleSubmit(onSubmitHandler)}
          className="flex flex-col justify-center w-full h-full"
        >
          <SignUpHeading>Create an account</SignUpHeading>
          <SignUpContainer>
            <FormInput
              label="EMAIL"
              name="email"
              required={true}
              type="email"
            />
            <FormInput
              label="USERNAME"
              name="name"
              required={true}
              type="text"
              minLength={2}
              maxLength={32}
            />
            <FormInput
              label="PASSWORD"
              name="password"
              required={true}
              type="password"
            />
            <FormInput
              label="CONFIRM PASSWORD"
              name="passwordConfirm"
              required={true}
              type="password"
            />
            <LoadingButton loading={store.requestLoading}>
              <SubmitText>Continue</SubmitText>
            </LoadingButton>
            <FormQuestion
              linkText="Already have an account?"
              linkHref="/sign-in"
            />
          </SignUpContainer>
        </form>
      </FormProvider>
    </FormContainer>
  );
}
