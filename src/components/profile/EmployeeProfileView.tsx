import React, { useState } from 'react';
import { useHRMS } from '../../context/HRMSContext';
import { useAuth } from '../../context/AuthContext';
import { SalaryBreakdownTab } from './SalaryBreakdownTab';
import {
  User,
  FileText,
  Lock,
  DollarSign,
  Mail,
  Phone,
  Building,
  UserCheck,
  Edit2,
  ArrowLeft,
  Briefcase,
  Award,
  Heart,
  Home,
  CreditCard,
  PhoneCall,
  Check,
} from 'lucide-react';

export const EmployeeProfileView: React.FC = () => {
  const { selectedEmployee, employees, updateEmployeeSalary, updateEmployeeProfile, setActiveTab } = useHRMS();
  const { isAdmin, currentUser } = useAuth();

  // Active tab state in Profile view
  const [profileTab, setProfileTab] = useState<'resume' | 'private' | 'salary'>('resume');

  // Active employee target
  const employee = selectedEmployee || employees.find(e => e.employeeId === currentUser.employeeId) || employees[0];

  // Editable bio state
  const [isEditingBio, setIsEditingBio] = useState(false);
  const [aboutText, setAboutText] = useState(employee.profileDetails.about);
  const [saveToast, setSaveToast] = useState(false);

  const handleSaveBio = () => {
    updateEmployeeProfile(employee.id, {
      about: aboutText,
    });
    setIsEditingBio(false);
    setSaveToast(true);
    setTimeout(() => setSaveToast(false), 2000);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12 animate-in fade-in duration-200">
      {/* Top Breadcrumb & Return Action */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setActiveTab('employees')}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-[#16171E] border border-slate-200 dark:border-[#272834] text-xs font-bold text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-[#1F202A] transition-colors shadow-xs"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Dashboard</span>
        </button>

        {saveToast && (
          <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/40 px-3 py-1 rounded-xl flex items-center gap-1 animate-in fade-in">
            <Check className="w-3.5 h-3.5" />
            Profile changes saved
          </span>
        )}
      </div>

      {/* Profile Dossier Header (Excalidraw Wireframe Row 1/2) */}
      <div className="bg-white dark:bg-[#16171E] border border-slate-200 dark:border-[#272834] rounded-2xl p-6 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          {/* Avatar + Main Details */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            <div className="relative self-start">
              <img
                src={employee.avatarUrl}
                alt={employee.name}
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border-2 border-slate-200 dark:border-[#383A4A] shadow-xs"
              />
              <button
                onClick={() => alert("Avatar upload will connect with storage layer.")}
                className="absolute bottom-0 right-0 p-1.5 rounded-lg bg-[#714B67] dark:bg-[#875A7B] text-white hover:bg-[#5B3B53] shadow-xs transition-colors"
                title="Change Avatar"
              >
                <Edit2 className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">{employee.name}</h1>
                <span className="px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-[#714B67]/10 dark:bg-[#875A7B]/20 text-[#714B67] dark:text-[#D8B4D1] border border-[#714B67]/20 dark:border-[#875A7B]/30">
                  {employee.jobPosition}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 pt-2 text-xs text-slate-600 dark:text-slate-300">
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
                  <span>{employee.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
                  <span>{employee.mobile}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Building className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
                  <span>{employee.company} ({employee.department})</span>
                </div>
                <div className="flex items-center gap-2">
                  <UserCheck className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
                  <span>Manager: <strong className="text-slate-800 dark:text-slate-200">{employee.manager}</strong></span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Meta Badge */}
          <div className="bg-slate-50 dark:bg-[#111216] border border-slate-200 dark:border-[#22242E] rounded-xl p-4 text-xs space-y-1.5 lg:w-64 self-stretch flex flex-col justify-center">
            <div className="flex justify-between">
              <span className="text-slate-500 dark:text-slate-400">Employee ID:</span>
              <span className="font-mono font-bold text-[#714B67] dark:text-purple-300">{employee.employeeId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 dark:text-slate-400">Role Authority:</span>
              <span className="font-bold text-slate-800 dark:text-slate-200 capitalize">{employee.role}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 dark:text-slate-400">Current Status:</span>
              <span className={`font-bold capitalize ${
                employee.status === 'present' ? 'text-emerald-700 dark:text-emerald-400' : employee.status === 'leave' ? 'text-sky-700 dark:text-sky-400' : 'text-amber-700 dark:text-amber-400'
              }`}>
                {employee.status}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Navigation (Wireframe Exact: Resume | Private Info | Salary Info) */}
      <div className="flex items-center border-b border-slate-200 dark:border-[#272834] gap-2">
        <button
          onClick={() => setProfileTab('resume')}
          className={`flex items-center gap-2 px-5 py-3 text-xs md:text-sm font-bold border-b-2 transition-all ${
            profileTab === 'resume'
              ? 'border-[#714B67] dark:border-[#875A7B] text-[#714B67] dark:text-[#D8B4D1]'
              : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Resume</span>
        </button>

        <button
          onClick={() => setProfileTab('private')}
          className={`flex items-center gap-2 px-5 py-3 text-xs md:text-sm font-bold border-b-2 transition-all ${
            profileTab === 'private'
              ? 'border-[#714B67] dark:border-[#875A7B] text-[#714B67] dark:text-[#D8B4D1]'
              : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          <Lock className="w-4 h-4" />
          <span>Private Info</span>
        </button>

        <button
          onClick={() => setProfileTab('salary')}
          className={`flex items-center gap-2 px-5 py-3 text-xs md:text-sm font-bold border-b-2 transition-all ${
            profileTab === 'salary'
              ? 'border-[#714B67] dark:border-[#875A7B] text-[#714B67] dark:text-[#D8B4D1]'
              : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          <DollarSign className="w-4 h-4" />
          <span>Salary Info</span>
        </button>
      </div>

      {/* Tab Content Views */}
      <div className="pt-2">
        {/* Tab 1: Resume */}
        {profileTab === 'resume' && (
          <div className="space-y-6">
            {/* About Me / Bio Section */}
            <div className="bg-white dark:bg-[#16171E] border border-slate-200 dark:border-[#272834] rounded-2xl p-5 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-[#714B67] dark:text-[#D8B4D1]" />
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">About Me</h3>
                </div>
                {!isEditingBio ? (
                  <button
                    onClick={() => setIsEditingBio(true)}
                    className="text-xs text-[#714B67] dark:text-[#D8B4D1] hover:underline font-bold flex items-center gap-1"
                  >
                    <Edit2 className="w-3 h-3" />
                    <span>Edit Bio</span>
                  </button>
                ) : (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setIsEditingBio(false)}
                      className="text-xs text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 font-medium"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleSaveBio}
                      className="px-3 py-1 bg-[#714B67] dark:bg-[#875A7B] text-white rounded-lg text-xs font-bold"
                    >
                      Save Bio
                    </button>
                  </div>
                )}
              </div>

              {isEditingBio ? (
                <textarea
                  rows={4}
                  value={aboutText}
                  onChange={e => setAboutText(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-[#111216] border border-slate-200 dark:border-[#272834] rounded-xl p-3 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#714B67]"
                />
              ) : (
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                  {employee.profileDetails.about}
                </p>
              )}
            </div>

            {/* Why I love my job & Hobbies */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white dark:bg-[#16171E] border border-slate-200 dark:border-[#272834] rounded-2xl p-5 shadow-xs">
                <div className="flex items-center gap-2 mb-3">
                  <Briefcase className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">What I Love About My Job</h3>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                  {employee.profileDetails.whatILoveAboutJob}
                </p>
              </div>

              <div className="bg-white dark:bg-[#16171E] border border-slate-200 dark:border-[#272834] rounded-2xl p-5 shadow-xs">
                <div className="flex items-center gap-2 mb-3">
                  <Heart className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">Interests & Hobbies</h3>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                  {employee.profileDetails.interestsAndHobbies}
                </p>
              </div>
            </div>

            {/* Skills & Certifications */}
            <div className="bg-white dark:bg-[#16171E] border border-slate-200 dark:border-[#272834] rounded-2xl p-5 shadow-xs">
              <div className="flex items-center gap-2 mb-3">
                <Award className="w-4 h-4 text-[#714B67] dark:text-[#D8B4D1]" />
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">Skills & Certifications</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {employee.profileDetails.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-slate-100 dark:bg-[#1E1F28] border border-slate-200 dark:border-[#2D2F3E] text-slate-700 dark:text-slate-200 rounded-lg text-xs font-semibold"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Private Info */}
        {profileTab === 'private' && (
          <div className="space-y-4">
            <div className="bg-white dark:bg-[#16171E] border border-slate-200 dark:border-[#272834] rounded-2xl p-5 shadow-xs">
              <div className="flex items-center gap-2 mb-4">
                <Home className="w-4 h-4 text-[#714B67] dark:text-[#D8B4D1]" />
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">Residential & Personal Information</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="p-3.5 bg-slate-50 dark:bg-[#111216] rounded-xl border border-slate-200 dark:border-[#22242E]">
                  <span className="text-slate-500 dark:text-slate-400 font-bold block">Permanent Address</span>
                  <p className="text-slate-800 dark:text-slate-200 mt-1 font-semibold">{employee.profileDetails.address}</p>
                </div>
                <div className="p-3.5 bg-slate-50 dark:bg-[#111216] rounded-xl border border-slate-200 dark:border-[#22242E]">
                  <span className="text-slate-500 dark:text-slate-400 font-bold block">Joined Company</span>
                  <p className="text-slate-800 dark:text-slate-200 mt-1 font-semibold font-mono">{employee.joinedDate}</p>
                </div>
                <div className="p-3.5 bg-slate-50 dark:bg-[#111216] rounded-xl border border-slate-200 dark:border-[#22242E]">
                  <span className="text-slate-500 dark:text-slate-400 font-bold block">Work Location</span>
                  <p className="text-slate-800 dark:text-slate-200 mt-1 font-semibold">{employee.location}</p>
                </div>
                <div className="p-3.5 bg-slate-50 dark:bg-[#111216] rounded-xl border border-slate-200 dark:border-[#22242E]">
                  <span className="text-slate-500 dark:text-slate-400 font-bold block">Work Email</span>
                  <p className="text-slate-800 dark:text-slate-200 mt-1 font-semibold font-mono">{employee.email}</p>
                </div>
              </div>
            </div>

            {/* Financial & Emergency Contact */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white dark:bg-[#16171E] border border-slate-200 dark:border-[#272834] rounded-2xl p-5 shadow-xs">
                <div className="flex items-center gap-2 mb-3">
                  <CreditCard className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">Bank & Payroll Records</h3>
                </div>
                <div className="p-3 bg-slate-50 dark:bg-[#111216] rounded-xl border border-slate-200 dark:border-[#22242E] text-xs">
                  <span className="text-slate-500 dark:text-slate-400 block font-medium">Bank Information:</span>
                  <p className="text-slate-800 dark:text-slate-200 font-semibold font-mono mt-1">{employee.profileDetails.bankAccount}</p>
                </div>
              </div>

              <div className="bg-white dark:bg-[#16171E] border border-slate-200 dark:border-[#272834] rounded-2xl p-5 shadow-xs">
                <div className="flex items-center gap-2 mb-3">
                  <PhoneCall className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">Emergency Contact</h3>
                </div>
                <div className="p-3 bg-slate-50 dark:bg-[#111216] rounded-xl border border-slate-200 dark:border-[#22242E] text-xs">
                  <span className="text-slate-500 dark:text-slate-400 block font-medium">Emergency Details:</span>
                  <p className="text-slate-800 dark:text-slate-200 font-semibold mt-1">{employee.profileDetails.emergencyContact}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Salary Info */}
        {profileTab === 'salary' && (
          <SalaryBreakdownTab
            employee={employee}
            onUpdateWage={newMonthly => updateEmployeeSalary(employee.id, newMonthly)}
          />
        )}
      </div>
    </div>
  );
};
