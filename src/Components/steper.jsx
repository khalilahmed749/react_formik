import React, { useState } from "react";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import {
  Stepper,
  Step,
  StepLabel,
  Button,
  TextField,
} from "@mui/material";

const steps = [
  "Personal Information",
  "Contact Information",
  "Address Information",
  "Account Security",
];

const initialValues = {
  firstName: "",
  lastName: "",
  username: "",
  dateOfBirth: "",
  email: "",
  phoneNumber: "",
  alternatePhone: "",
  country: "",
  state: "",
  city: "",
  postalCode: "",
  streetAddress: "",
  apartment: "",
  password: "",
  confirmPassword: "",
  acceptTerms: false,
};

const inputStyles = {
  "& .MuiInputLabel-root": {
    color: "#fff",
  },
  "& .MuiInputLabel-root.Mui-focused": {
    color: "#fff",
  },
  "& .MuiInputBase-input": {
    color: "#fff",
  },
  "& .MuiOutlinedInput-root": {
    "& fieldset": {
      borderColor: "#fff",
    },
    "&:hover fieldset": {
      borderColor: "#fff",
    },
    "&.Mui-focused fieldset": {
      borderColor: "#fff",
    },
  },
};

const validationSchema = [
  Yup.object({
    firstName: Yup.string().required("First Name is required"),
    lastName: Yup.string().required("Last Name is required"),
    username: Yup.string().required("Username is required"),
    dateOfBirth: Yup.date().required("Date of Birth is required"),
  }),
  Yup.object({
    email: Yup.string().email("Invalid Email").required("Email is required"),
    phoneNumber: Yup.string().required("Phone Number is required"),
    alternatePhone: Yup.string().required("alternate phone number is required "),
  }),
  Yup.object({
    country: Yup.string().required("Country is required"),
    state: Yup.string().required("State/Province is required"),
    city: Yup.string().required("City is required"),
    postalCode: Yup.string().required("Postal Code is required"),
    streetAddress: Yup.string().required("Street Address is required"),
    apartment: Yup.string().required(""),
  }),
  Yup.object({
    password: Yup.string()
      .min(8, "Minimum 8 characters")
      .required("Password is required"),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref("password")], "Passwords must match")
      .required("Confirm Password is required"),
    acceptTerms: Yup.boolean().oneOf(
      [true],
      "You must accept Terms & Conditions"
    ),
  }),
];

const stepFields = [
  ["firstName", "lastName", "username", "dateOfBirth"],
  ["email", "phoneNumber", "alternatePhone"],
  ["country", "state", "city", "postalCode", "streetAddress", "apartment"],
  ["password", "confirmPassword", "acceptTerms"],
];

export const StepperForm = () => {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <div style={{ width: "850px", margin: "50px auto" }}>
      <Stepper
        activeStep={activeStep}
        alternativeLabel
        sx={{
          "& .MuiStepLabel-label": {
            color: "#fff !important",
          },
          "& .MuiStepLabel-label.Mui-active": {
            color: "#fff !important",
          },
          "& .MuiStepLabel-label.Mui-completed": {
            color: "#fff !important",
          },
          "& .MuiStepIcon-root": {
            color: "#777",
          },
          "& .MuiStepIcon-root.Mui-active": {
            color: "#1976d2",
          },
          "& .MuiStepIcon-root.Mui-completed": {
            color: "#2e7d32",
          },
        }}
      >
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema[activeStep]}
        validateOnChange={false}
        validateOnBlur={true}
        onSubmit={(values) => {
          console.log(values);
          alert("Form Submitted Successfully");
        }}
      >
        {({ validateForm, errors, touched, setTouched, setFieldValue }) => (
          <Form style={{ marginTop: "20px" }}>
            {/* STEP 1 */}
            {activeStep === 0 && (
              <>
                <Field
                  as={TextField}
                  label="First Name"
                  name="firstName"
                  fullWidth
                  margin="normal"
                  sx={inputStyles}
                  error={touched.firstName && Boolean(errors.firstName)}
                  helperText={touched.firstName && errors.firstName}
                />
                <Field
                  as={TextField}
                  label="Last Name"
                  name="lastName"
                  fullWidth
                  margin="normal"
                  sx={inputStyles}
                  error={touched.lastName && Boolean(errors.lastName)}
                  helperText={touched.lastName && errors.lastName}
                />
                <Field
                  as={TextField}
                  label="Username"
                  name="username"
                  fullWidth
                  margin="normal"
                  sx={inputStyles}
                  error={touched.username && Boolean(errors.username)}
                  helperText={touched.username && errors.username}
                />
                <Field
                  as={TextField}
                  type="date"
                  name="dateOfBirth"
                  fullWidth
                  margin="normal"
                  sx={inputStyles}
                  InputLabelProps={{ shrink: true }}
                  error={touched.dateOfBirth && Boolean(errors.dateOfBirth)}
                  helperText={touched.dateOfBirth && errors.dateOfBirth}
                />
              </>
            )}

            {/* STEP 2 */}
            {activeStep === 1 && (
              <>
                <Field
                  as={TextField}
                  label="Email Address"
                  name="email"
                  fullWidth
                  margin="normal"
                  sx={inputStyles}
                  error={touched.email && Boolean(errors.email)}
                  helperText={touched.email && errors.email}
                />
                <Field
                  as={TextField}
                  label="Phone Number"
                  name="phoneNumber"
                  fullWidth
                  margin="normal"
                  sx={inputStyles}
                  error={touched.phoneNumber && Boolean(errors.phoneNumber)}
                  helperText={touched.phoneNumber && errors.phoneNumber}
                />
                <Field
                  as={TextField}
                  label="Alternate Phone"
                  name="alternatePhone"
                  fullWidth
                  margin="normal"
                  sx={inputStyles}
                  error={touched.alternatePhone && Boolean(errors.alternatePhone)}
                  helperText={touched.alternatePhone && errors.alternatePhone}
                />
              </>
            )}

            {/* STEP 3 */}
            {activeStep === 2 && (
              <>
                <Field
                  as={TextField}
                  label="Country"
                  name="country"
                  fullWidth
                  margin="normal"
                  sx={inputStyles}
                  error={touched.country && Boolean(errors.country)}
                  helperText={touched.country && errors.country}
                />
                <Field
                  as={TextField}
                  label="State"
                  name="state"
                  fullWidth
                  margin="normal"
                  sx={inputStyles}
                  error={touched.state && Boolean(errors.state)}
                  helperText={touched.state && errors.state}
                />
                <Field
                  as={TextField}
                  label="City"
                  name="city"
                  fullWidth
                  margin="normal"
                  sx={inputStyles}
                  error={touched.city && Boolean(errors.city)}
                  helperText={touched.city && errors.city}
                />
                <Field
                  as={TextField}
                  label="Postal Code"
                  name="postalCode"
                  fullWidth
                  margin="normal"
                  sx={inputStyles}
                  error={touched.postalCode && Boolean(errors.postalCode)}
                  helperText={touched.postalCode && errors.postalCode}
                />
                <Field
                  as={TextField}
                  label="Street Address"
                  name="streetAddress"
                  fullWidth
                  margin="normal"
                  sx={inputStyles}
                  error={touched.streetAddress && Boolean(errors.streetAddress)}
                  helperText={touched.streetAddress && errors.streetAddress}
                />
                <Field
                  as={TextField}
                  label="Apartment / Suite"
                  name="apartment"
                  fullWidth
                  margin="normal"
                  sx={inputStyles}
                  error={touched.apartment && Boolean(errors.apartment)}
                  helperText={touched.apartment && errors.apartment}
                />
              </>
            )}

            {/* STEP 4 - FIXED */}
            {activeStep === 3 && (
              <>
                <Field
                  as={TextField}
                  type="password"
                  label="Password"
                  name="password"
                  fullWidth
                  margin="normal"
                  sx={inputStyles}
                  error={!!(touched.password && errors.password)}
                  helperText={touched.password ? errors.password : ""}
                />
                <Field
                  as={TextField}
                  type="password"
                  label="Confirm Password"
                  name="confirmPassword"
                  fullWidth
                  margin="normal"
                  sx={inputStyles}
                  error={!!(touched.confirmPassword && errors.confirmPassword)}
                  helperText={touched.confirmPassword ? errors.confirmPassword : ""}
                />

                {/* FIXED CHECKBOX */}
                <div style={{ marginTop: "20px" }}>
                  <label style={{ color: "#fff", display: "flex", alignItems: "center", gap: "10px" }}>
                    <Field
                      type="checkbox"
                      name="acceptTerms"
                      // This sets touched when checkbox is clicked
                      onClick={() => {
                        setTouched({ ...touched, acceptTerms: true });
                      }}
                      // This ensures the value is properly toggled
                      onChange={(e) => {
                        setFieldValue("acceptTerms", e.target.checked);
                      }}
                    />
                    Accept Terms & Conditions
                  </label>
                  {touched.acceptTerms && errors.acceptTerms && (
                    <div style={{ color: "#ff4444", fontSize: "14px", marginTop: "5px" }}>
                      {errors.acceptTerms}
                    </div>
                  )}
                </div>
              </>
            )}

            <div style={{ marginTop: "20px", display: "flex", gap: "10px" }}>
              {activeStep > 0 && (
                <Button
                  type="button"
                  variant="outlined"
                  onClick={() => {
                    setTouched({});
                    setActiveStep((prev) => prev - 1);
                  }}
                >
                  Back
                </Button>
              )}

              {activeStep < steps.length - 1 ? (
                <Button
                  type="button"
                  variant="contained"
                  onClick={async () => {
                    const touchedFields = {};
                    stepFields[activeStep].forEach((field) => {
                      touchedFields[field] = true;
                    });
                    setTouched(touchedFields);

                    const validationErrors = await validateForm();
                    const hasErrors = stepFields[activeStep].some(
                      (field) => validationErrors[field]
                    );

                    if (!hasErrors) {
                      setTouched({});
                      setActiveStep((prev) => prev + 1);
                    }
                  }}
                >
                  Next
                </Button>
              ) : (
                <Button type="submit" variant="contained" color="success">
                  Submit
                </Button>
              )}
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};