import React, { useState } from "react";
import { Lock, Unlock, Upload, School, FileX, Check, ExternalLink } from "lucide-react";

export const UserDocument = () => {
  const documentCategories = [
    {
      name: "Study Documents",
      documents: [
        { key: "tenthGrade", label: "10th Grade Certificate", icon: <School size={20} /> },
        { key: "twelfthGrade", label: "12th Grade Certificate", icon: <School size={20} /> },
        { key: "undergraduate", label: "Undergraduate Certificate", icon: <Upload size={20} /> },
        { key: "postgraduate", label: "Postgraduate Certificate", icon: <Upload size={20} /> },
        { key: "diploma", label: "Diploma Certificate", icon: <Upload size={20} /> },
        { key: "certificateCourses", label: "Certificate Courses", icon: <Upload size={20} /> },
        { key: "transcripts", label: "Transcripts", icon: <Upload size={20} /> },
        { key: "migrationCertificate", label: "Migration Certificate", icon: <Upload size={20} /> },
      ],
    },
    {
      name: "Identification Documents",
      documents: [
        { key: "aadhaarCard", label: "Aadhaar Card", icon: <Upload size={20} /> },
        { key: "panCard", label: "PAN Card", icon: <Upload size={20} /> },
        { key: "voterID", label: "Voter ID", icon: <Upload size={20} /> },
        { key: "birthCertificate", label: "Birth Certificate", icon: <Upload size={20} /> },
        { key: "ewsCertificate", label: "EWS Certificate", icon: <Upload size={20} /> },
        { key: "sportsCertificate", label: "Sports Certificate", icon: <Upload size={20} /> },
        { key: "casteCertificate", label: "Caste Certificate", icon: <Upload size={20} /> },
      ],
    },
    {
      name: "Financial Documents",
      documents: [
        { key: "incomeCertificate", label: "Income Certificate", icon: <Upload size={20} /> },
        { key: "feeReceipt", label: "Fee Receipt", icon: <Upload size={20} /> },
        { key: "loanApproval", label: "Loan Approval Document", icon: <Upload size={20} /> },
      ]
    },
    {
      name: "Other Necessary Documents",
      documents: [
        { key: "passportSizePhoto", label: "Passport Size Photograph", icon: <Upload size={20} /> },
        { key: "signature", label: "Signature", icon: <Upload size={20} /> },
        { key: "characterCertificate", label: "Character Certificate", icon: <Upload size={20} /> },
        { key: "medicalCertificate", label: "Medical Certificate", icon: <Upload size={20} /> },
        { key: "transferCertificate", label: "Transfer Certificate", icon: <Upload size={20} /> },
      ],
    },
    {
      name: "Other Documents",
      documents: [
        { key: "communityCertificate", label: "Community Certificate", icon: <Upload size={20} /> },
        { key: "courseCompletionCertificate", label: "Course Completion Certificate", icon: <Upload size={20} /> },
      ],
    },
  ];

  const details = [
    { label: "Name", value: "John Doe" },
    { label: "Father's Name", value: "Richard Doe" },
    { label: "Mother's Name", value: "Mary Doe" },
    { label: "Date of Birth", value: "01-Jan-1990" },
    { label: "Gender", value: "Male" },
    { label: "Email", value: "john.doe@example.com" },
    { label: "Phone", value: "+1234567890" },
    { label: "Address", value: "1234 Elm Street, Springfield" },
    { label: "Aadhaar Number", value: "1234-5678-9012" },
    { label: "Pan Card Number", value: "ABCDE1234F" },
    { label: "Passport Number", value: "A1234567" },
    { label: "Marital Status", value: "Married" },
    { label: "Nationality", value: "Indian" }
  ];

  const [documents, setDocuments] = useState(
    Object.fromEntries(
      documentCategories.flatMap(category =>
        category.documents.map(doc => [doc.key, null])
      )
    )
  );
  const [isLocked, setIsLocked] = useState(false);

  const handleFileChange = (event, key) => {
    const file = event.target.files[0];
    setDocuments((prev) => ({ ...prev, [key]: file }));
  };

  const handlePreview = (key) => {
    const file = documents[key];
    if (file) {
      const fileURL = URL.createObjectURL(file);
      window.open(fileURL);
    }
  };

  const toggleLock = () => {
    setIsLocked((prevState) => !prevState);
  };

  const calculateProgress = (category) => {
    const totalDocuments = category.documents.length;
    const uploadedDocuments = category.documents.filter(doc => documents[doc.key]).length;
    return (uploadedDocuments / totalDocuments) * 100;
  };

  return (
    <div className=" mx-auto p-2">
      <h1 className="text-xl font-bold mb-6 text-gray-800 hidden md:block">Your Document Wallet</h1>
      
      <div className="flex flex-wrap justify-between items-center mb-4 gap-4">
        <div className="flex items-center gap-2 bg-blue-50 p-3 rounded-lg shadow cursor-pointer hover:bg-blue-100 transition-colors">
          <img src="/api/placeholder/32/32" alt="DigiLocker" className="w-6 h-6" />
          <span className="font-medium text-blue-700">Connect DigiLocker</span>
        </div>

        <button 
          onClick={toggleLock} 
          className={`flex items-center gap-2 p-3 rounded-lg shadow transition-colors cursor-pointer ${
            isLocked 
              ? "bg-red-50 text-red-700 hover:bg-red-100" 
              : "bg-green-50 text-green-700 hover:bg-green-100"
          }`}
        >
          {isLocked ? <Lock size={18} /> : <Unlock size={18} />}
          <span className="font-medium">{isLocked ? "Documents Locked" : "Documents Unlocked"}</span>
        </button>
      </div>

      <div className="bg-white p-4 rounded-lg shadow-md mb-2">
        <h2 className="text-lg font-semibold mb-4 text-gray-800 border-b pb-2">Personal Details</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {details.map((detail, index) => (
            <div key={index} className="flex">
              <span className="font-medium text-gray-700 mr-2">{detail.label}:</span>
              <span className="text-gray-800">{detail.value}</span>
            </div>
          ))}
        </div>
      </div>

      {!isLocked && (
        <div className="space-y-8">
          {documentCategories.map((category) => (
            <div key={category.name} className="bg-white p-6 rounded-lg shadow-md">
              <div className="mb-4">
                <div className="flex justify-between items-center mb-2">
                  <h2 className="text-lg font-semibold text-gray-800">{category.name}</h2>
                  <span className="text-sm text-gray-500">
                    {category.documents.filter(doc => documents[doc.key]).length}/{category.documents.length} uploaded
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full" 
                    style={{ width: `${calculateProgress(category)}%` }}
                  ></div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {category.documents.map(({ key, label, icon }) => (
                  <div key={key} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-center mb-3 gap-2">
                      <span className="text-blue-600">{icon}</span>
                      <h3 className="font-medium text-gray-800 text-sm">{label}</h3>
                    </div>

                    <label 
                      htmlFor={`file-${key}`} 
                      className={`block w-full border-2 border-dashed rounded-lg p-4 text-center mb-3 cursor-pointer transition-colors ${
                        documents[key] ? 'border-green-300 bg-green-50' : 'border-gray-300 hover:border-blue-300 hover:bg-blue-50'
                      }`}
                    >
                      <div className="flex flex-col items-center">
                        <Upload className="w-8 h-8 text-gray-500 mb-2" />
                        <span className="text-sm text-gray-600">
                          {documents[key] ? 'Change file' : 'Upload document'}
                        </span>
                        {documents[key] && (
                          <span className="text-xs text-gray-500 mt-1 truncate max-w-full">
                            {documents[key].name}
                          </span>
                        )}
                      </div>
                      <input
                        id={`file-${key}`}
                        type="file"
                        className="hidden"
                        accept=".pdf,.jpg,.jpeg,.png"
                        onChange={(e) => handleFileChange(e, key)}
                      />
                    </label>

                    <div className="flex items-center justify-between">
                      <span className={`flex items-center text-xs gap-1 ${
                        documents[key] ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {documents[key] ? (
                          <>
                            <Check size={14} />
                            <span>Uploaded</span>
                          </>
                        ) : (
                          <>
                            <FileX size={14} />
                            <span>Not Uploaded</span>
                          </>
                        )}
                      </span>

                      {documents[key] && (
                        <button
                          onClick={() => handlePreview(key)}
                          className="text-xs flex items-center gap-1 text-blue-600 hover:text-blue-800"
                        >
                          <ExternalLink size={14} />
                          <span>Preview</span>
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
