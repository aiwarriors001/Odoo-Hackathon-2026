import React, { useState } from 'react';
import { Employee } from '../../types/employee';
import { useAuth } from '../../context/AuthContext';
import { SalaryBreakdownTab } from './SalaryBreakdownTab';
import {
  ArrowLeft,
  Mail,
  Phone,
  Building,
  MapPin,
  UserCheck,
  Edit2,
  Plus,
  Award,
  BookOpen,
  Briefcase,
  Home,
  Shield,
  CreditCard,
  PhoneCall,
  Check,
} from 'lucide-react';

interface EmployeeProfileViewProps {
  employee: Employee;
  onBack: () => void;
  onUpdateEmployee?: (updated: Employee) => void;
}

export const EmployeeProfileView: React.FC<EmployeeProfileViewProps> = ({
  employee,
  onBack,
  onUpdateEmployee,
}) => {
  const { isAdmin, currentUser } = useAuth();
  const [activeTab, setActiveTab] = useState<'resume' | 'private' | 'salary'>('resume');
  const [isEditingResume, setIsEditingResume] = useState(false);
  const [aboutText, setAboutText] = useState(employee.profileDetails.about);
  const [whatILoveText, setWhatILoveText] = useState(employee.profileDetails.whatILoveAboutJob);
  const [hobbiesText, setHobbiesText] = useState(employee.profileDetails.interestsAndHobbies);
  const [newSkill, setNewSkill] = useState('');
  const [showSkillInput, setShowSkillInput] = useState(false);
  const [skillsList, setSkillsList] = useState(employee.profileDetails.skills);
  const [saveToast, setSaveToast] = useState(false);

  const canEdit = isAdmin || currentUser.employeeId === employee.employeeId;

  const handleAddSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkill.trim()) return;
    setSkillsList(prev => [...prev, newSkill.trim()]);
    setNewSkill('');
    setShowSkillInput(false);
  };

  const handleSaveProfile = () => {
    const updated: Employee = {
      ...employee,
      profileDetails: {
        ...employee.profileDetails,
        about: aboutText,
        whatILoveAboutJob: whatILoveText,
        interestsAndHobbies: hobbiesText,
        skills: skillsList,
      },
    };
    if (onUpdateEmployee) {
      onUpdateEmployee(updated);
    }
    setIsEditingResume(false);
    setSaveToast(true);
    setTimeout(() => setSaveToast(false), 2000);
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12 animate-in fade-in duration-200">
      {/* Top Header / Breadcrumb */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white bg-[#1E1E24] hover:bg-[#282834] border border-[#2E2E38] px-3.5 py-1.5 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Dashboard</span>
        </button>

        <div className="flex items-center gap-2">
          {saveToast && (
            <span className="text-xs text-emerald-400 bg-emerald-950/60 border border-emerald-700/50 px-3 py-1 rounded-lg flex items-center gap-1.5 animate-in fade-in">
              <Check className="w-3.5 h-3.5" />
              Profile changes saved
            </span>
          )}
          {canEdit && activeTab === 'resume' && (
            <button
              onClick={() => {
                if (isEditingResume) {
                  handleSaveProfile();
                } else {
                  setIsEditingResume(true);
                }
              }}
              className="px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-[#714B67] hover:bg-[#875A7B] text-white flex items-center gap-1.5 transition-colors shadow-sm"
            >
              <Edit2 className="w-3.5 h-3.5" />
              {isEditingResume ? 'Save Changes' : 'Edit Profile'}
            </button>
          )}
        </div>
      </div>

      {/* Main Profile Info Card (Wireframe Top Section) */}
      <div className="bg-[#1A1A20] border border-[#2B2B38] rounded-2xl p-6 shadow-sm">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
          {/* Avatar with pencil icon */}
          <div className="relative group">
            <img
              src={employee.avatarUrl}
              alt={employee.name}
              className="w-24 h-24 rounded-2xl object-cover border-2 border-[#3E3E50] shadow-md"
            />
            {canEdit && (
              <button
                className="absolute -bottom-1.5 -right-1.5 p-1.5 rounded-lg bg-[#714B67] text-white hover:bg-[#875A7B] border border-[#2B2B38] shadow-sm transition-colors"
                title="Update photo"
              >
                <Edit2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Profile Overview Details (Grid layout from wireframe) */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-y-3 gap-x-6 text-xs">
            <div>
              <span className="text-slate-400 block text-[11px]">Full Name</span>
              <h2 className="text-lg font-bold text-white leading-tight">{employee.name}</h2>
              <span className="text-[#D8B4D1] font-medium">{employee.jobPosition}</span>
            </div>

            <div>
              <span className="text-slate-400 block text-[11px]">Company</span>
              <p className="font-semibold text-slate-200">{employee.company}</p>
              <span className="text-slate-400 text-[11px] block mt-0.5">
                Dept: <span className="text-slate-300 font-medium">{employee.department}</span>
              </span>
            </div>

            <div>
              <span className="text-slate-400 block text-[11px]">Login / Employee ID</span>
              <p className="font-mono font-semibold text-purple-300">{employee.employeeId}</p>
              <span className="text-slate-400 text-[11px] block mt-0.5">
                Role: <span className="capitalize text-slate-300 font-medium">{employee.role}</span>
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-slate-500 flex-shrink-0" />
              <div className="truncate">
                <span className="text-slate-400 block text-[10px]">Email</span>
                <span className="text-slate-200 font-medium truncate block">{employee.email}</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-slate-500 flex-shrink-0" />
              <div>
                <span className="text-slate-400 block text-[10px]">Mobile</span>
                <span className="text-slate-200 font-medium block">{employee.mobile}</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-slate-500 flex-shrink-0" />
              <div>
                <span className="text-slate-400 block text-[10px]">Manager / Lead</span>
                <span className="text-slate-200 font-medium block">{employee.manager}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Navigation (Wireframe: Resume | Private Info | Salary Info) */}
      <div className="border-b border-[#282834] flex items-center gap-2">
        <button
          onClick={() => setActiveTab('resume')}
          className={`px-4 py-2.5 text-xs md:text-sm font-semibold transition-all border-b-2 flex items-center gap-2 ${
            activeTab === 'resume'
              ? 'border-[#714B67] text-white bg-[#1A1A20] rounded-t-lg'
              : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-[#16161C]'
          }`}
        >
          <BookOpen className="w-4 h-4 text-[#D8B4D1]" />
          Resume
        </button>

        <button
          onClick={() => setActiveTab('private')}
          className={`px-4 py-2.5 text-xs md:text-sm font-semibold transition-all border-b-2 flex items-center gap-2 ${
            activeTab === 'private'
              ? 'border-[#714B67] text-white bg-[#1A1A20] rounded-t-lg'
              : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-[#16161C]'
          }`}
        >
          <Shield className="w-4 h-4 text-sky-400" />
          Private Info
        </button>

        <button
          onClick={() => setActiveTab('salary')}
          className={`px-4 py-2.5 text-xs md:text-sm font-semibold transition-all border-b-2 flex items-center gap-2 ${
            activeTab === 'salary'
              ? 'border-[#714B67] text-white bg-[#1A1A20] rounded-t-lg'
              : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-[#16161C]'
          }`}
        >
          <Briefcase className="w-4 h-4 text-emerald-400" />
          Salary Info
          {isAdmin && (
            <span className="text-[10px] bg-purple-900/50 text-purple-300 px-1.5 py-0.2 rounded border border-purple-700/50 font-mono">
              Admin
            </span>
          )}
        </button>
      </div>

      {/* Tab Contents */}
      {activeTab === 'resume' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-2">
          {/* Left 2 Cols: About & Work Sections */}
          <div className="lg:col-span-2 space-y-4">
            {/* About Box */}
            <div className="bg-[#1A1A20] border border-[#2B2B38] rounded-xl p-5">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">About</h4>
                {canEdit && <Edit2 className="w-3.5 h-3.5 text-slate-500" />}
              </div>
              {isEditingResume ? (
                <textarea
                  rows={3}
                  value={aboutText}
                  onChange={e => setAboutText(e.target.value)}
                  className="w-full bg-[#121216] border border-[#3E3E52] rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-[#714B67]"
                />
              ) : (
                <p className="text-xs text-slate-300 leading-relaxed">{aboutText}</p>
              )}
            </div>

            {/* What I love about my job */}
            <div className="bg-[#1A1A20] border border-[#2B2B38] rounded-xl p-5">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                  What I love about my job
                </h4>
                {canEdit && <Edit2 className="w-3.5 h-3.5 text-slate-500" />}
              </div>
              {isEditingResume ? (
                <textarea
                  rows={3}
                  value={whatILoveText}
                  onChange={e => setWhatILoveText(e.target.value)}
                  className="w-full bg-[#121216] border border-[#3E3E52] rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-[#714B67]"
                />
              ) : (
                <p className="text-xs text-slate-300 leading-relaxed">{whatILoveText}</p>
              )}
            </div>

            {/* My interests and hobbies */}
            <div className="bg-[#1A1A20] border border-[#2B2B38] rounded-xl p-5">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                  My interests and hobbies
                </h4>
                {canEdit && <Edit2 className="w-3.5 h-3.5 text-slate-500" />}
              </div>
              {isEditingResume ? (
                <textarea
                  rows={3}
                  value={hobbiesText}
                  onChange={e => setHobbiesText(e.target.value)}
                  className="w-full bg-[#121216] border border-[#3E3E52] rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-[#714B67]"
                />
              ) : (
                <p className="text-xs text-slate-300 leading-relaxed">{hobbiesText}</p>
              )}
            </div>
          </div>

          {/* Right Col: Skills & Certification */}
          <div className="space-y-4">
            {/* Skills */}
            <div className="bg-[#1A1A20] border border-[#2B2B38] rounded-xl p-5">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">Skills</h4>
                {canEdit && (
                  <button
                    onClick={() => setShowSkillInput(!showSkillInput)}
                    className="text-xs text-[#D8B4D1] hover:text-white flex items-center gap-1 font-semibold"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add Skill
                  </button>
                )}
              </div>

              {showSkillInput && (
                <form onSubmit={handleAddSkill} className="flex gap-2 mb-3">
                  <input
                    type="text"
                    value={newSkill}
                    onChange={e => setNewSkill(e.target.value)}
                    placeholder="e.g. Next.js, GraphQL..."
                    className="flex-1 bg-[#121216] border border-[#3A3A4C] rounded-lg px-2.5 py-1 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#714B67]"
                  />
                  <button
                    type="submit"
                    className="px-2.5 py-1 bg-[#714B67] hover:bg-[#875A7B] text-white rounded-lg text-xs font-semibold"
                  >
                    Add
                  </button>
                </form>
              )}

              <div className="flex flex-wrap gap-1.5">
                {skillsList.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 bg-[#242430] border border-[#3A3A4C] text-slate-200 rounded-lg text-xs font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Certification */}
            <div className="bg-[#1A1A20] border border-[#2B2B38] rounded-xl p-5">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                  Certifications
                </h4>
                <Award className="w-4 h-4 text-amber-400" />
              </div>

              <div className="space-y-2">
                {employee.profileDetails.certifications.length === 0 ? (
                  <p className="text-xs text-slate-400">No certifications recorded.</p>
                ) : (
                  employee.profileDetails.certifications.map((cert, idx) => (
                    <div
                      key={idx}
                      className="p-2.5 bg-[#141418] border border-[#282834] rounded-lg text-xs text-slate-200 font-medium flex items-center gap-2"
                    >
                      <Award className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                      <span>{cert}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Private Info Tab */}
      {activeTab === 'private' && (
        <div className="bg-[#1A1A20] border border-[#2B2B38] rounded-xl p-6 space-y-4 text-xs">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="flex items-start gap-3 p-3 bg-[#141418] rounded-xl border border-[#282834]">
                <Home className="w-5 h-5 text-slate-400 mt-0.5" />
                <div>
                  <span className="text-slate-400 block text-[11px] font-semibold">Residential Address</span>
                  <p className="text-slate-200 font-medium mt-0.5">{employee.profileDetails.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-[#141418] rounded-xl border border-[#282834]">
                <CreditCard className="w-5 h-5 text-slate-400 mt-0.5" />
                <div>
                  <span className="text-slate-400 block text-[11px] font-semibold">Payroll Bank Account</span>
                  <p className="text-slate-200 font-medium mt-0.5">{employee.profileDetails.bankAccount}</p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-3 p-3 bg-[#141418] rounded-xl border border-[#282834]">
                <PhoneCall className="w-5 h-5 text-slate-400 mt-0.5" />
                <div>
                  <span className="text-slate-400 block text-[11px] font-semibold">Emergency Contact</span>
                  <p className="text-slate-200 font-medium mt-0.5">{employee.profileDetails.emergencyContact}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-[#141418] rounded-xl border border-[#282834]">
                <MapPin className="w-5 h-5 text-slate-400 mt-0.5" />
                <div>
                  <span className="text-slate-400 block text-[11px] font-semibold">Work Location & Mode</span>
                  <p className="text-slate-200 font-medium mt-0.5">{employee.location}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Salary Info Tab (RBAC Protected) */}
      {activeTab === 'salary' && <SalaryBreakdownTab employee={employee} />}
    </div>
  );
};
