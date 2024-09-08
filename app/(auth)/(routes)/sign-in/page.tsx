"use client";

import { useEffect } from "react";
import { useForm, SubmitHandler, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  FormContainer,
  FormInput,
  FormQuestion,
  SignInHeading,
  SignInSubheading,
  SubmitText,
  SignInSeparator,
  SignInLogoContainer,
  LoadingButton,
} from "@/components/auth/form";

import {
  SignInUserInput,
  SignInUserSchema,
} from "@/lib/validations/user.schema";
import { apiSignInUser } from "@/lib/requests";
import { useAuthStore } from "@/store/auth-store";
import { handleApiError } from "@/lib/api-error";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function Page() {
  const store = useAuthStore();
  const router = useRouter();

  const methods = useForm<SignInUserInput>({
    resolver: zodResolver(SignInUserSchema),
  });

  useEffect(() => {
    console.log(methods);
  }, []);

  const {
    reset,
    handleSubmit,
    formState: { isSubmitSuccessful },
  } = methods;

  useEffect(() => {
    if (isSubmitSuccessful) {
      reset();
    }
  }, [isSubmitSuccessful]);

  useEffect(() => {
    store.reset();
  }, []);

  async function SignInUserFunction(credentials: SignInUserInput) {
    store.setRequestLoading(true);
    try {
      await apiSignInUser(JSON.stringify(credentials));
      toast.success("Signed in successfully");
      return router.push("/");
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

  const onSubmitHandler: SubmitHandler<SignInUserInput> = (values) => {
    SignInUserFunction(values);
  };

  return (
    <FormContainer>
      <FormProvider {...methods}>
        <form
          onSubmit={handleSubmit(onSubmitHandler)}
          className="flex flex-col justify-center w-full h-full"
        >
          <SignInHeading>Welcome back!</SignInHeading>
          <SignInSubheading>
            {"We're so excited to see you again!"}
          </SignInSubheading>
          <FormInput label="EMAIL" name="email" required={true} type="email" />
          <FormInput
            label="PASSWORD"
            name="password"
            required={true}
            showForget={true}
            type="password"
          />
          <LoadingButton loading={store.requestLoading}>
            <SubmitText>Sign In</SubmitText>
          </LoadingButton>
          <FormQuestion
            linkText="Sign Up"
            otherText="Neet an account? "
            linkHref="/sign-up"
          />
        </form>
      </FormProvider>
      <SignInSeparator />
      <SignInLogoContainer />
    </FormContainer>
  );
}
