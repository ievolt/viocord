import React from "react";
import { useFormContext } from "react-hook-form";
import Link from "next/link";
import Image from "next/image";
import { twMerge } from "tailwind-merge";
import tw from "tailwind-styled-components";

import authImg from "@/public/auth.png";
import viocordImg from "@/public/viocord.png";

type FormInputProps = {
	label: string;
	name: string;
	required?: boolean;
	showForget?: boolean;
	type?: string;
	minLength?: number;
	maxLength?: number;
};

type FormQuestionProps = {
	linkText: string;
	otherText?: string;
	linkHref: string;
};

type LoadingButtonProps = {
	loading: boolean;
	btnColor?: string;
	textColor?: string;
	children: React.ReactNode;
};

type SpinnerProps = {
	width?: string;
	height?: string;
	color?: string;
	bgColor?: string;
};

export const FormContainer = tw.div`flex w-256 h-102 p-8 justify-between bg-white rounded-md select-none dark:bg-dark-100 dark:text-text-tertiary`;

export const SignUpContainer = tw.div`
  flex flex-col w-full h-full mt-5
`;
// const Container = tw.form`
//   flex flex-col w-120 bg-white rounded-md p-8
//   dark:bg-dark-100
// `;

export const SignInHeading = tw.h3`
  text-2xl text-center font-semibold mb-2 text-gray-600
  dark:text-text-primary
`;

export const SignUpHeading = tw.h3`
  text-center text-2xl leading-[1.875rem] font-semibold
  dark:text-white
`;

export const SignInSubheading = tw.span`
  text-center mb-5 text-gray-600
  dark:text-text-primary
`;

export const SignInSeparator = tw.div`
  w-0 h-0 border mx-8 self-center
  dark:border-dark-50/[.48]
`;

export const SubmitText = tw.span`
  flex items-center h-10
`;

export const LoadingText = tw.span`
  flex items-center h-10 text-indigo-500
`;

const GenericFieldset = tw.fieldset`
  flex flex-col mb-5
`;

const GenericLabel = tw.label`
  mb-2 text-xs text-gray-600 font-semibold
  dark:text-text-primary
`;

const GenericInput = tw.input`
  rounded-md p-1 outline-none p-2
  dark:bg-dark-400
`;

const GenericError = tw.span`
text-red-500 text-xs pt-1 block
`;

const Required = tw.span`
  text-red-500
`;

const Fine = tw.span`
  text-sm text-gray-500 mt-1
  dark:text-text-primary
`;

const LinkText = tw.span`
  text-url-link font-medium cursor-pointer
  hover:underline
  dark:text-url-link-dark
`;

export const FormInput: React.FC<FormInputProps> = ({
	label,
	name,
	required = true,
	showForget = false,
	type = "text",
	minLength = 1,
	maxLength = 100,
}) => {
	const {
		register,
		formState: { errors },
	} = useFormContext();
	return (
		<GenericFieldset>
			<GenericLabel htmlFor={name}>
				{label}
				{required && <Required>*</Required>}
			</GenericLabel>
			<GenericInput
				id={name}
				type={type}
				required={required}
				placeholder=" "
				minLength={minLength}
				maxLength={maxLength}
				{...register(name)}
			/>
			{errors[name] && (
				<GenericError>{errors[name]?.message as string}</GenericError>
			)}
			{showForget && (
				<FormQuestion linkText="Forgot your password?" linkHref="/sign-in" />
			)}
		</GenericFieldset>
	);
};

export const FormQuestion: React.FC<FormQuestionProps> = ({
	linkText,
	otherText = "",
	linkHref,
}) => {
	return (
		<Fine>
			{otherText}
			<Link href={linkHref} passHref>
				<LinkText>{linkText}</LinkText>
			</Link>
		</Fine>
	);
};

export const SignInLogoContainer = () => {
	return (
		<div className="flex flex-col justify-center items-center w-60 h-full text-center cursor-pointer">
			<div className="flex w-60 justify-center mt-12">
				<Image src={authImg} width={240} height={180} alt="Auth Image" />
			</div>
			<div className="flex w-60 justify-center">
				<Image src={viocordImg} width={240} height={180} alt="Viocord logo" />
			</div>
		</div>
	);
};

export const LoadingButton: React.FC<LoadingButtonProps> = ({
	textColor = "text-white",
	children,
	loading = false,
}) => {
	return (
		<button
			type="submit"
			className={twMerge(
				`flex justify-center rounded-md mb-2 py-0.5 px-4 bg-indigo-500 text-white cursor-pointer`,
				`${loading && "bg-[#ccc]"}`,
			)}
		>
			{loading ? (
				<div className="flex items-center gap-3">
					<Spinner />
					<LoadingText>Loading...</LoadingText>
				</div>
			) : (
				<span className={`${textColor}`}>{children}</span>
			)}
		</button>
	);
};

export const Spinner: React.FC<SpinnerProps> = ({
	width = "1.25rem",
	height = "1.25rem",
	color,
	bgColor,
}) => {
	return (
		<svg
			role="status"
			className={twMerge(
				"mr-2 text-gray-200 animate-spin dark:text-gray-600 fill-blue-600",
				`${color} ${bgColor}`,
			)}
			style={{ height, width }}
			viewBox="0 0 100 101"
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
		>
			<path
				d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
				fill="currentColor"
			/>
			<path
				d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
				fill="currentFill"
			/>
		</svg>
	);
};
