import { ChevronDown } from "lucide-react";
import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";


export const Account = () => {
  const [formData, setFormData] = useState({
    name: "",
    dob: "",
    language: "",
    primaryEmail: "",
    recoveryEmail: "",
    primaryPhone: "",
    recoveryPhone: "",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
    isPublic: false,
  });
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    let tempErrors = {};
    if (formData.name.length < 2) {
      tempErrors.name = "Name must be at least 2 characters.";
    }
    if (formData.name.length > 30) {
      tempErrors.name = "Name must not be longer than 30 characters.";
    }
    if (!formData.dob) {
      tempErrors.dob = "A date of birth is required.";
    }
    if (!formData.language) {
      tempErrors.language = "Please select a language.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.primaryEmail)) {
      tempErrors.primaryEmail = "Please enter a valid email address.";
    }
    if (formData.recoveryEmail && !emailRegex.test(formData.recoveryEmail)) {
      tempErrors.recoveryEmail = "Please enter a valid recovery email address.";
    }
    if (formData.primaryEmail === formData.recoveryEmail) {
      tempErrors.recoveryEmail =
        "Recovery email must be different from primary email.";
    }

    // Phone validation
    const phoneRegex = /^\+?[\d\s-]{10,}$/;
    if (formData.primaryPhone && !phoneRegex.test(formData.primaryPhone)) {
      tempErrors.primaryPhone = "Please enter a valid phone number";
    }
    if (formData.recoveryPhone && !phoneRegex.test(formData.recoveryPhone)) {
      tempErrors.recoveryPhone = "Please enter a valid phone number";
    }
    if (
      formData.primaryPhone === formData.recoveryPhone &&
      formData.recoveryPhone
    ) {
      tempErrors.recoveryPhone =
        "Recovery phone must be different from primary phone";
    }

    // Password validation
    if (
      formData.currentPassword ||
      formData.newPassword ||
      formData.confirmPassword
    ) {
      if (!formData.currentPassword) {
        tempErrors.currentPassword = "Current password is required";
      }
      if (!formData.newPassword) {
        tempErrors.newPassword = "New password is required";
      } else if (formData.newPassword.length < 8) {
        tempErrors.newPassword = "Password must be at least 8 characters";
      }
      if (!formData.confirmPassword) {
        tempErrors.confirmPassword = "Please confirm your new password";
      } else if (formData.newPassword !== formData.confirmPassword) {
        tempErrors.confirmPassword = "Passwords do not match";
      }
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      console.log("Form submitted:", formData);
      // Show success message
      alert(
        "Form submitted successfully!\n" + JSON.stringify(formData, null, 2)
      );
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="w-full mx-auto bg-white">
      <div className="mb-4 md:block hidden">
        <h1 className="text-xl font-semibold ">Account Settings</h1>
      </div>
      <div className="space-y-4">
        {/* Contact Information Section */}
        <div className="bg-white">
          <Dialog>
            <DialogTrigger asChild>
              <div className="flex items-center justify-between p-4 rounded-lg border border-gray-200 cursor-pointer hover:bg-gray-50">
                <div className="space-y-1">
                  <h3 className="font-medium text-base">Contact Information</h3>
                  <p className="text-sm text-gray-500">
                    Manage your email addresses and phone numbers
                  </p>
                </div>
                <ChevronDown className="h-5 w-5 text-gray-500" />
              </div>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Contact Information</DialogTitle>
                <DialogDescription>
                  Update your contact details below. Make sure to provide at
                  least one primary contact method.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-6">
                {/* Email Section */}
                <div className="space-y-4">
                  <h4 className="font-medium">Email Addresses</h4>
                  <div className="space-y-4">
                    <div>
                      <label
                        htmlFor="primaryEmail"
                        className="text-sm font-medium"
                      >
                        Primary Email
                      </label>
                      <input
                        type="email"
                        id="primaryEmail"
                        name="primaryEmail"
                        value={formData.primaryEmail}
                        onChange={handleInputChange}
                        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
                        placeholder="Enter your primary email"
                      />
                      {errors.primaryEmail && (
                        <span className="text-red-500 text-xs">
                          {errors.primaryEmail}
                        </span>
                      )}
                    </div>
                    <div>
                      <label
                        htmlFor="recoveryEmail"
                        className="text-sm font-medium"
                      >
                        Recovery Email
                      </label>
                      <input
                        type="email"
                        id="recoveryEmail"
                        name="recoveryEmail"
                        value={formData.recoveryEmail}
                        onChange={handleInputChange}
                        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
                        placeholder="Enter your recovery email"
                      />
                      {errors.recoveryEmail && (
                        <span className="text-red-500 text-xs">
                          {errors.recoveryEmail}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Phone Section */}
                <div className="space-y-4">
                  <h4 className="font-medium">Phone Numbers</h4>
                  <div className="space-y-4">
                    <div>
                      <label
                        htmlFor="primaryPhone"
                        className="text-sm font-medium"
                      >
                        Primary Phone
                      </label>
                      <input
                        type="tel"
                        id="primaryPhone"
                        name="primaryPhone"
                        value={formData.primaryPhone}
                        onChange={handleInputChange}
                        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
                        placeholder="Enter your primary phone"
                      />
                      {errors.primaryPhone && (
                        <span className="text-red-500 text-xs">
                          {errors.primaryPhone}
                        </span>
                      )}
                    </div>
                    <div>
                      <label
                        htmlFor="recoveryPhone"
                        className="text-sm font-medium"
                      >
                        Recovery Phone
                      </label>
                      <input
                        type="tel"
                        id="recoveryPhone"
                        name="recoveryPhone"
                        value={formData.recoveryPhone}
                        onChange={handleInputChange}
                        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
                        placeholder="Enter your recovery phone"
                      />
                      {errors.recoveryPhone && (
                        <span className="text-red-500 text-xs">
                          {errors.recoveryPhone}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
              <Button type="button" onClick={handleSubmit} className="w-full">
                Save Changes
              </Button>
            </DialogContent>
          </Dialog>
        </div>

        {/* Password Section */}
        <div className="bg-white">
          <Dialog>
            <DialogTrigger asChild>
              <div className="flex items-center justify-between p-4 rounded-lg border border-gray-200 cursor-pointer hover:bg-gray-50">
                <div className="space-y-1">
                  <h3 className="font-medium text-base">Change Password</h3>
                  <p className="text-sm text-gray-500">Update your password</p>
                </div>
                <ChevronDown className="h-5 w-5 text-gray-500" />
              </div>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Change Password</DialogTitle>
                <DialogDescription>
                  Update your password below.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-6">
                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="currentPassword"
                      className="text-sm font-medium"
                    >
                      Current Password
                    </label>
                    <input
                      type="password"
                      id="currentPassword"
                      name="currentPassword"
                      value={formData.currentPassword}
                      onChange={handleInputChange}
                      className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
                      placeholder="Enter your current password"
                    />
                    {errors.currentPassword && (
                      <span className="text-red-500 text-xs">
                        {errors.currentPassword}
                      </span>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="newPassword"
                      className="text-sm font-medium"
                    >
                      New Password
                    </label>
                    <input
                      type="password"
                      id="newPassword"
                      name="newPassword"
                      value={formData.newPassword}
                      onChange={handleInputChange}
                      className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
                      placeholder="Enter your new password"
                    />
                    {errors.newPassword && (
                      <span className="text-red-500 text-xs">
                        {errors.newPassword}
                      </span>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="confirmPassword"
                      className="text-sm font-medium"
                    >
                      Confirm Password
                    </label>
                    <input
                      type="password"
                      id="confirmPassword"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
                      placeholder="Confirm your new password"
                    />
                    {errors.confirmPassword && (
                      <span className="text-red-500 text-xs">
                        {errors.confirmPassword}
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <Button type="button" onClick={handleSubmit} className="w-full">
                Save Changes
              </Button>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </div>
  );
};
