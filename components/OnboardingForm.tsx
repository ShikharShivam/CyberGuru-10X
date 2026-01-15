import React, { useState } from 'react';
import { StudentProfile } from '../types';

interface OnboardingFormProps {
  onComplete: (profile: StudentProfile) => void;
}

const OnboardingForm: React.FC<OnboardingFormProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<Partial<StudentProfile>>({
    skillLevel: 'Noob',
    careerGoal: 'Confused',
    studyBackground: 'Tech',
  });

  const handleChange = (field: keyof StudentProfile, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    setStep((prev) => prev + 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.age) {
      onComplete(formData as StudentProfile);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-6 bg-cyber-800/90 backdrop-blur-md rounded-xl cyber-border text-cyber-secondary relative overflow-hidden">
      {/* Decorative Scan Line */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyber-primary to-transparent opacity-50"></div>
      
      <div className="mb-8 text-center">
        <h2 className="text-2xl font-mono font-bold text-cyber-primary tracking-widest mb-2">
          IDENTITY VERIFICATION
        </h2>
        <p className="text-slate-400 text-sm">BlueGuard Protocol: Mandatory Onboarding</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {step === 1 && (
          <div className="space-y-4 animate-fade-in">
            <div>
              <label className="block text-xs uppercase tracking-wider mb-1 text-cyber-primary">Codename (Name)</label>
              <input
                required
                type="text"
                className="w-full p-3 rounded bg-cyber-900 border border-cyber-700 text-white focus:border-cyber-primary focus:outline-none focus:ring-1 focus:ring-cyber-primary transition-all"
                placeholder="Enter your name"
                value={formData.name || ''}
                onChange={(e) => handleChange('name', e.target.value)}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider mb-1 text-cyber-primary">Age</label>
                <input
                  required
                  type="number"
                  className="w-full p-3 rounded bg-cyber-900 border border-cyber-700 text-white focus:border-cyber-primary focus:outline-none"
                  placeholder="25"
                  value={formData.age || ''}
                  onChange={(e) => handleChange('age', e.target.value)}
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider mb-1 text-cyber-primary">Gender</label>
                <select
                  className="w-full p-3 rounded bg-cyber-900 border border-cyber-700 text-white focus:border-cyber-primary focus:outline-none"
                  value={formData.gender || ''}
                  onChange={(e) => handleChange('gender', e.target.value)}
                >
                  <option value="">Select</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>
            <button
              type="button"
              onClick={handleNext}
              disabled={!formData.name || !formData.age}
              className="w-full mt-6 py-3 bg-cyber-primary/20 hover:bg-cyber-primary/40 border border-cyber-primary text-cyber-primary font-bold rounded transition-all uppercase tracking-widest disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next Step_
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4 animate-fade-in">
             <div>
                <label className="block text-xs uppercase tracking-wider mb-1 text-cyber-primary">Study Background</label>
                <div className="grid grid-cols-3 gap-2">
                  {['Tech', 'Non-Tech', 'Science', 'Commerce', 'Arts'].map((bg) => (
                    <button
                      key={bg}
                      type="button"
                      onClick={() => handleChange('studyBackground', bg)}
                      className={`p-2 text-sm border rounded transition-all ${
                        formData.studyBackground === bg
                          ? 'bg-cyber-primary text-black border-cyber-primary font-bold'
                          : 'bg-cyber-900 text-slate-400 border-cyber-700 hover:border-cyber-primary'
                      }`}
                    >
                      {bg}
                    </button>
                  ))}
                </div>
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider mb-1 text-cyber-primary">Highest Qualification</label>
              <input
                required
                type="text"
                className="w-full p-3 rounded bg-cyber-900 border border-cyber-700 text-white focus:border-cyber-primary focus:outline-none"
                placeholder="e.g. B.Tech CS, 12th Grade, BCA"
                value={formData.highestQualification || ''}
                onChange={(e) => handleChange('highestQualification', e.target.value)}
              />
            </div>
             <div className="flex justify-between gap-4 mt-6">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="w-1/3 py-3 border border-slate-600 text-slate-400 font-bold rounded hover:bg-slate-800"
                >
                  _Back
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="w-2/3 py-3 bg-cyber-primary/20 hover:bg-cyber-primary/40 border border-cyber-primary text-cyber-primary font-bold rounded transition-all uppercase tracking-widest"
                >
                  Next Step_
                </button>
             </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4 animate-fade-in">
            <div>
              <label className="block text-xs uppercase tracking-wider mb-1 text-cyber-primary">Current Skill Level</label>
               <div className="flex gap-2">
                  {['Noob', 'Beginner', 'Intermediate'].map((level) => (
                    <button
                      key={level}
                      type="button"
                      onClick={() => handleChange('skillLevel', level)}
                      className={`flex-1 p-3 text-sm border rounded transition-all ${
                        formData.skillLevel === level
                          ? 'bg-cyber-secondary text-white border-cyber-secondary font-bold shadow-[0_0_10px_rgba(59,130,246,0.5)]'
                          : 'bg-cyber-900 text-slate-400 border-cyber-700 hover:border-cyber-secondary'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
            </div>
            
            <div>
              <label className="block text-xs uppercase tracking-wider mb-1 text-cyber-primary">Career Goal</label>
               <div className="flex gap-2">
                  {['Red Team', 'Blue Team', 'Confused'].map((goal) => (
                    <button
                      key={goal}
                      type="button"
                      onClick={() => handleChange('careerGoal', goal)}
                      className={`flex-1 p-3 text-sm border rounded transition-all ${
                        formData.careerGoal === goal
                          ? 'bg-cyber-primary text-black border-cyber-primary font-bold shadow-[0_0_10px_rgba(6,182,212,0.5)]'
                          : 'bg-cyber-900 text-slate-400 border-cyber-700 hover:border-cyber-primary'
                      }`}
                    >
                      {goal}
                    </button>
                  ))}
                </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider mb-1 text-cyber-primary">Daily Time Commitment</label>
              <input
                required
                type="text"
                className="w-full p-3 rounded bg-cyber-900 border border-cyber-700 text-white focus:border-cyber-primary focus:outline-none"
                placeholder="e.g. 1 hour, 30 mins"
                value={formData.timeCommitment || ''}
                onChange={(e) => handleChange('timeCommitment', e.target.value)}
              />
            </div>

            <div className="flex justify-between gap-4 mt-6">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="w-1/3 py-3 border border-slate-600 text-slate-400 font-bold rounded hover:bg-slate-800"
                >
                  _Back
                </button>
                <button
                  type="submit"
                  className="w-2/3 py-3 bg-gradient-to-r from-cyber-secondary to-cyber-primary text-white font-bold rounded shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:shadow-[0_0_30px_rgba(6,182,212,0.6)] transition-all uppercase tracking-widest"
                >
                  INITIALIZE SYSTEM_
                </button>
             </div>
          </div>
        )}
      </form>
    </div>
  );
};

export default OnboardingForm;
