import { useState } from "react";
import { getProfile, clearProfile } from "@/utils/profile";
import ProfileSetup from "@/components/ProfileSetup";
import { User, Mail, Calendar, Shield, Pencil, Trash2, BookOpen, Heart, BarChart2 } from "lucide-react";
import { getBooks } from "@/utils/localStorage";
import { Link } from "wouter";

export default function Profile({ onProfileUpdate }) {
  const [profile, setProfile] = useState(getProfile());
  const [showEdit, setShowEdit] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const books = getBooks();
  const favorites = books.filter((b) => b.favorite);
  const categories = new Set(books.map((b) => b.category)).size;

  function handleEditComplete(updated) {
    setProfile(updated);
    setShowEdit(false);
    if (onProfileUpdate) onProfileUpdate(updated);
  }

  function handleDelete() {
    clearProfile();
    setProfile(null);
    setShowDeleteConfirm(false);
    if (onProfileUpdate) onProfileUpdate(null);
  }

  if (!profile) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <User className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
        <h2 className="text-xl font-bold text-foreground mb-2">No Profile Found</h2>
        <p className="text-sm text-muted-foreground mb-6">Set up your profile to personalize your BookShelf experience.</p>
        <button
          onClick={() => setShowEdit(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-semibold hover:opacity-90 transition-opacity"
        >
          <User className="w-4 h-4" />
          Create Profile
        </button>
        {showEdit && (
          <ProfileSetup
            onComplete={handleEditComplete}
            onSkip={() => setShowEdit(false)}
          />
        )}
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      {/* Profile Card */}
      <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm mb-6">
        {/* Banner */}
        <div className="h-28 bg-gradient-to-r from-primary/30 via-primary/20 to-primary/10" />

        {/* Avatar + Info */}
        <div className="px-6 pb-6">
          <div className="flex items-end justify-between -mt-12 mb-4">
            <div className="relative">
              <img
                src={profile.avatar}
                alt={profile.name}
                className="w-24 h-24 rounded-2xl border-4 border-card shadow-lg bg-muted"
              />
              <div className={`absolute bottom-1 right-1 w-4 h-4 rounded-full border-2 border-card ${
                profile.gender === "female" ? "bg-pink-400" : "bg-blue-400"
              }`} />
            </div>
            <div className="flex gap-2 mb-1">
              <button
                onClick={() => setShowEdit(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium border border-border rounded-lg text-muted-foreground hover:bg-accent transition-colors"
              >
                <Pencil className="w-3.5 h-3.5" />
                Edit
              </button>
              <button
                onClick={() => setShowDeleteConfirm(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium border border-destructive/30 rounded-lg text-destructive hover:bg-destructive/10 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Reset
              </button>
            </div>
          </div>

          <h1 className="text-2xl font-bold text-foreground">{profile.name}</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {profile.gender === "female" ? "👧 Girl" : "👦 Boy"}
            {profile.age ? ` · ${profile.age} years old` : ""}
          </p>

          <div className="flex flex-col gap-2 mt-4">
            {profile.email && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span>{profile.email}</span>
              </div>
            )}
            {profile.age && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="w-4 h-4 flex-shrink-0" />
                <span>{profile.age} years old</span>
              </div>
            )}
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Shield className="w-4 h-4 flex-shrink-0" />
              <span>Member since {new Date(profile.createdAt).toLocaleDateString("en-US", { month: "long", year: "numeric" })}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Library Stats */}
      <h2 className="text-base font-semibold text-foreground mb-3">Your Library Stats</h2>
      <div className="grid grid-cols-3 gap-4 mb-6">
        <Link href="/" className="bg-card border border-border rounded-xl p-4 text-center hover:shadow-md transition-shadow group">
          <BookOpen className="w-6 h-6 text-primary mx-auto mb-2 group-hover:scale-110 transition-transform" />
          <p className="text-2xl font-bold text-foreground">{books.length}</p>
          <p className="text-xs text-muted-foreground mt-0.5">Total Books</p>
        </Link>
        <Link href="/favorites" className="bg-card border border-border rounded-xl p-4 text-center hover:shadow-md transition-shadow group">
          <Heart className="w-6 h-6 text-rose-500 mx-auto mb-2 group-hover:scale-110 transition-transform" />
          <p className="text-2xl font-bold text-foreground">{favorites.length}</p>
          <p className="text-xs text-muted-foreground mt-0.5">Favorites</p>
        </Link>
        <Link href="/dashboard" className="bg-card border border-border rounded-xl p-4 text-center hover:shadow-md transition-shadow group">
          <BarChart2 className="w-6 h-6 text-violet-500 mx-auto mb-2 group-hover:scale-110 transition-transform" />
          <p className="text-2xl font-bold text-foreground">{categories}</p>
          <p className="text-xs text-muted-foreground mt-0.5">Categories</p>
        </Link>
      </div>

      {/* Edit modal */}
      {showEdit && (
        <ProfileSetup
          existingProfile={profile}
          onComplete={handleEditComplete}
          onSkip={() => setShowEdit(false)}
        />
      )}

      {/* Delete confirmation */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-card border border-border rounded-2xl p-6 w-full max-w-sm shadow-2xl">
            <h3 className="text-lg font-bold text-foreground mb-2">Reset Profile?</h3>
            <p className="text-sm text-muted-foreground mb-5">
              This will remove your profile information. Your book collection will stay safe.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1 py-2.5 border border-border rounded-xl text-sm font-medium text-muted-foreground hover:bg-accent transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="flex-1 py-2.5 bg-destructive text-destructive-foreground rounded-xl text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                Yes, Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}