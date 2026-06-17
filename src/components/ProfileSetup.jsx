import { useState } from "react";
import { saveProfile, BOY_AVATARS, GIRL_AVATARS } from "../utils/profile";
import { User, Mail, Calendar, Camera, Check, X } from "lucide-react";

export default function ProfileSetup({ onComplete, onSkip, existingProfile }) {
  const isEdit = !!existingProfile;
  const [step, setStep] = useState(1);
  const [name, setName] = useState(existingProfile?.name || "");
  const [age, setAge] = useState(existingProfile?.age || "");
  const [gender, setGender] = useState(existingProfile?.gender || "");
  const [email, setEmail] = useState(existingProfile?.email || "");
  const [avatar, setAvatar] = useState(existingProfile?.avatar || "");
  const [errors, setErrors] = useState({});

  const avatarList = gender === "female" ? GIRL_AVATARS : BOY_AVATARS;

  function validateStep1() {
    const errs = {};
    if (!name.trim()) errs.name = "Name is required";
    if (!gender) errs.gender = "Please select gender";
    if (age && (isNaN(age) || age < 1 || age > 120)) errs.age = "Enter a valid age";
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = "Enter a valid email";
    return errs;
  }

  function handleNext() {
    const errs = validateStep1();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setErrors({});
    if (existingProfile?.gender !== gender) setAvatar("");
    setStep(2);
  }

  function handleSave() {
    const profile = {
      name: name.trim(), age: age ? Number(age) : null, gender,
      email: email.trim(),
      avatar: avatar || (gender === "female" ? GIRL_AVATARS[0].url : BOY_AVATARS[0].url),
      createdAt: existingProfile?.createdAt || new Date().toISOString(),
    };
    saveProfile(profile);
    onComplete(profile);
  }

  const inputClass = (field) =>
    `w-full px-4 py-2.5 bg-background border rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 transition-all ${
      errors[field] ? "border-destructive focus:ring-destructive/30" : "border-border focus:ring-primary/30 focus:border-primary"
    }`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-card border border-border rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
        <div className="bg-gradient-to-r from-primary/20 to-primary/5 px-6 pt-6 pb-4 border-b border-border">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-foreground">{isEdit ? "Edit Profile" : "Welcome to BookShelf! 📚"}</h2>
              <p className="text-sm text-muted-foreground mt-0.5">{isEdit ? "Update your profile info" : "Set up your profile to get started"}</p>
            </div>
            {(isEdit || onSkip) && (
              <button onClick={onSkip} className="p-1.5 rounded-lg text-muted-foreground hover:bg-accent transition-colors">
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
          <div className="flex items-center gap-2 mt-4">
            <div className={`flex items-center gap-1.5 text-xs font-medium ${step >= 1 ? "text-primary" : "text-muted-foreground"}`}>
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold border-2 ${step > 1 ? "bg-primary border-primary text-primary-foreground" : "border-primary text-primary"}`}>
                {step > 1 ? <Check className="w-3 h-3" /> : "1"}
              </div>Your Info
            </div>
            <div className="flex-1 h-px bg-border" />
            <div className={`flex items-center gap-1.5 text-xs font-medium ${step >= 2 ? "text-primary" : "text-muted-foreground"}`}>
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold border-2 ${step === 2 ? "border-primary text-primary" : "border-border text-muted-foreground"}`}>2</div>
              Pick Avatar
            </div>
          </div>
        </div>

        {step === 1 && (
          <div className="p-6 flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-foreground flex items-center gap-1.5"><User className="w-4 h-4 text-muted-foreground" />Name *</label>
              <input type="text" placeholder="Your full name" value={name}
                onChange={(e) => { setName(e.target.value); setErrors((p) => ({ ...p, name: "" })); }}
                className={inputClass("name")} />
              {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-foreground">Gender *</label>
              <div className="flex gap-3">
                <button type="button" onClick={() => { setGender("male"); setErrors((p) => ({ ...p, gender: "" })); }}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border text-sm font-medium transition-all ${gender === "male" ? "bg-blue-500/10 border-blue-500 text-blue-600" : "border-border text-muted-foreground hover:bg-accent"}`}>
                  <span className="text-base">♂</span>Boy
                </button>
                <button type="button" onClick={() => { setGender("female"); setErrors((p) => ({ ...p, gender: "" })); }}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border text-sm font-medium transition-all ${gender === "female" ? "bg-pink-500/10 border-pink-500 text-pink-600" : "border-border text-muted-foreground hover:bg-accent"}`}>
                  <span className="text-base">♀</span>Girl
                </button>
              </div>
              {errors.gender && <p className="text-xs text-destructive">{errors.gender}</p>}
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-foreground flex items-center gap-1.5"><Calendar className="w-4 h-4 text-muted-foreground" />Age</label>
              <input type="number" placeholder="Your age (optional)" value={age} min="1" max="120"
                onChange={(e) => { setAge(e.target.value); setErrors((p) => ({ ...p, age: "" })); }}
                className={inputClass("age")} />
              {errors.age && <p className="text-xs text-destructive">{errors.age}</p>}
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-foreground flex items-center gap-1.5"><Mail className="w-4 h-4 text-muted-foreground" />Email</label>
              <input type="email" placeholder="your@email.com (optional)" value={email}
                onChange={(e) => { setEmail(e.target.value); setErrors((p) => ({ ...p, email: "" })); }}
                className={inputClass("email")} />
              {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
            </div>
            <button onClick={handleNext} className="w-full py-2.5 bg-primary text-primary-foreground text-sm font-semibold rounded-xl hover:opacity-90 transition-opacity mt-1">
              Next — Pick Your Avatar →
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="p-6 flex flex-col gap-4">
            <div className="flex items-center gap-2 mb-1">
              <Camera className="w-4 h-4 text-muted-foreground" />
              <p className="text-sm font-medium text-foreground">Choose your avatar <span className="text-xs text-muted-foreground">({gender === "female" ? "Girl" : "Boy"})</span></p>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {avatarList.map((av) => (
                <button key={av.id} onClick={() => setAvatar(av.url)}
                  className={`relative rounded-2xl border-2 p-1.5 transition-all hover:scale-105 ${avatar === av.url ? "border-primary shadow-lg shadow-primary/20" : "border-border hover:border-primary/50"}`}>
                  <img src={av.url} alt={av.label} className="w-full aspect-square rounded-xl bg-muted" />
                  <p className="text-xs text-center text-muted-foreground mt-1 font-medium">{av.label}</p>
                  {avatar === av.url && (
                    <div className="absolute top-1 right-1 w-5 h-5 bg-primary rounded-full flex items-center justify-center">
                      <Check className="w-3 h-3 text-primary-foreground" />
                    </div>
                  )}
                </button>
              ))}
            </div>
            {avatar && (
              <div className="flex items-center gap-3 bg-muted/50 rounded-xl p-3">
                <img src={avatar} alt="Selected" className="w-12 h-12 rounded-full border-2 border-primary" />
                <div>
                  <p className="text-sm font-semibold text-foreground">{name}</p>
                  <p className="text-xs text-muted-foreground">{gender === "male" ? "Boy" : "Girl"}{age ? ` · ${age} years` : ""}{email ? ` · ${email}` : ""}</p>
                </div>
              </div>
            )}
            <div className="flex gap-3">
              <button onClick={() => setStep(1)} className="flex-1 py-2.5 border border-border text-sm font-medium text-muted-foreground rounded-xl hover:bg-accent transition-colors">← Back</button>
              <button onClick={handleSave} className="flex-1 py-2.5 bg-primary text-primary-foreground text-sm font-semibold rounded-xl hover:opacity-90 transition-opacity">
                {isEdit ? "Save Changes ✓" : "Create Profile 🎉"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}