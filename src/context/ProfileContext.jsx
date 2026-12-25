import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import {
  clearStoredProfile,
  copyTextToClipboard,
  getMonogram,
  loadStoredProfile,
  normalizeUrl,
  persistProfile,
} from '../utils/profileStorage';

const ProfileContext = createContext(null);

export function getDefaultProfileState() {
  return {
    name: portfolioData.personal.name,
    headline: portfolioData.personal.headline,
    bio: portfolioData.personal.shortIntro,
    college: portfolioData.education.entries[0]?.institution || 'Vels University, Chennai',
    degree:
      portfolioData.personal.degree ||
      'B.Tech CSE – Artificial Intelligence and Machine Learning',
    github: portfolioData.personal.socials.github,
    linkedin: portfolioData.personal.socials.linkedin,
    email: portfolioData.personal.email,
    phone: portfolioData.personal.phone || '',
    location: portfolioData.personal.location || 'Chennai, India',
    availabilityText: portfolioData.personal.availabilityText,

    // Profile picture state: 'default' | 'custom' | 'none'
    profileImageMode: portfolioData.personal.profileImage ? 'default' : 'none',
    profileImageName: portfolioData.personal.profileImage ? 'profile.jpg' : '',
    profileImageSize: 0,
    profileImageBlob: null,

    // Resume state: 'default' | 'custom' | 'none'
    resumeMode: portfolioData.resume.filePath ? 'default' : 'none',
    resumeFileName: portfolioData.resume.downloadFileName,
    resumeFileSize: 0,
    resumeUpdatedAt: portfolioData.resume.lastUpdated,
    resumeBlob: null,
  };
}

export function ProfileProvider({ children }) {
  const [profile, setProfile] = useState(getDefaultProfileState);
  const [isHydrated, setIsHydrated] = useState(false);
  const [storageBackend, setStorageBackend] = useState('indexeddb');
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [assetPreview, setAssetPreview] = useState(null); // { type: 'image' | 'resume', url, title, fileName }
  const [toast, setToast] = useState(null); // { message, tone: 'success' | 'info' | 'error' }

  const toastTimerRef = useRef(null);
  const imageObjectUrlRef = useRef(null);
  const resumeObjectUrlRef = useRef(null);

  const showToast = useCallback((message, tone = 'success') => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ message, tone, id: Date.now() });
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 3400);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast(null);
  }, []);

  // Hydrate persistent state from IndexedDB on initial load
  useEffect(() => {
    let active = true;
    (async () => {
      const saved = await loadStoredProfile();
      if (active && saved) {
        const defaults = getDefaultProfileState();
        setProfile({
          ...defaults,
          ...saved,
          // Keep binary Blobs valid only if actually Blob instances
          profileImageBlob: saved.profileImageBlob instanceof Blob ? saved.profileImageBlob : null,
          resumeBlob: saved.resumeBlob instanceof Blob ? saved.resumeBlob : null,
          profileImageMode:
            saved.profileImageMode === 'custom' && !(saved.profileImageBlob instanceof Blob)
              ? defaults.profileImageMode
              : saved.profileImageMode || defaults.profileImageMode,
          resumeMode:
            saved.resumeMode === 'custom' && !(saved.resumeBlob instanceof Blob)
              ? defaults.resumeMode
              : saved.resumeMode || defaults.resumeMode,
        });
      }
      if (active) setIsHydrated(true);
    })();
    return () => {
      active = false;
    };
  }, []);

  // Manage Blob Object URLs cleanly without memory leaks
  const profileImageUrl = useMemo(() => {
    if (imageObjectUrlRef.current) {
      URL.revokeObjectURL(imageObjectUrlRef.current);
      imageObjectUrlRef.current = null;
    }
    if (profile.profileImageMode === 'custom' && profile.profileImageBlob instanceof Blob) {
      const url = URL.createObjectURL(profile.profileImageBlob);
      imageObjectUrlRef.current = url;
      return url;
    }
    if (profile.profileImageMode === 'default' && portfolioData.personal.profileImage) {
      return portfolioData.personal.profileImage;
    }
    return '';
  }, [profile.profileImageMode, profile.profileImageBlob]);

  const resumeUrl = useMemo(() => {
    if (resumeObjectUrlRef.current) {
      URL.revokeObjectURL(resumeObjectUrlRef.current);
      resumeObjectUrlRef.current = null;
    }
    if (profile.resumeMode === 'custom' && profile.resumeBlob instanceof Blob) {
      const url = URL.createObjectURL(profile.resumeBlob);
      resumeObjectUrlRef.current = url;
      return url;
    }
    if (profile.resumeMode === 'default' && portfolioData.resume.filePath) {
      return portfolioData.resume.filePath;
    }
    return '';
  }, [profile.resumeMode, profile.resumeBlob]);

  useEffect(() => {
    return () => {
      if (imageObjectUrlRef.current) URL.revokeObjectURL(imageObjectUrlRef.current);
      if (resumeObjectUrlRef.current) URL.revokeObjectURL(resumeObjectUrlRef.current);
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const saveProfile = useCallback(
    async (nextDraft) => {
      const normalized = {
        ...profile,
        ...nextDraft,
        name: nextDraft.name.trim(),
        headline: nextDraft.headline.trim(),
        bio: nextDraft.bio.trim(),
        college: nextDraft.college.trim(),
        degree: nextDraft.degree.trim(),
        github: normalizeUrl(nextDraft.github),
        linkedin: normalizeUrl(nextDraft.linkedin),
        email: nextDraft.email.trim(),
      };

      const result = await persistProfile(normalized);
      if (!result.ok) {
        showToast(result.error || 'Could not save changes.', 'error');
        return result;
      }

      setProfile(normalized);
      setStorageBackend(result.backend || 'indexeddb');
      if (result.warning) {
        showToast(result.warning, 'info');
      } else {
        showToast('Profile changes saved persistently.', 'success');
      }
      return result;
    },
    [profile, showToast]
  );

  const savePartialAsset = useCallback(
    async (partial, successMessage) => {
      const next = { ...profile, ...partial };
      const result = await persistProfile(next);
      if (!result.ok) {
        showToast(result.error || 'Could not update file.', 'error');
        return result;
      }
      setProfile(next);
      setStorageBackend(result.backend || 'indexeddb');
      if (result.warning) {
        showToast(result.warning, 'info');
      } else if (successMessage) {
        showToast(successMessage, 'success');
      }
      return result;
    },
    [profile, showToast]
  );

  const resetProfile = useCallback(async () => {
    await clearStoredProfile();
    const defaults = getDefaultProfileState();
    setProfile(defaults);
    showToast('Profile reset to default verified information.', 'info');
    return defaults;
  }, [showToast]);

  const copyEmail = useCallback(async () => {
    const ok = await copyTextToClipboard(profile.email);
    if (ok) {
      showToast(`Email copied: ${profile.email}`, 'success');
    } else {
      showToast('Could not copy automatically — please copy the email manually.', 'error');
    }
    return ok;
  }, [profile.email, showToast]);

  const openImagePreview = useCallback(
    (customUrl, customTitle) => {
      const url = customUrl || profileImageUrl;
      if (!url) return;
      setAssetPreview({
        type: 'image',
        url,
        title: customTitle || `${profile.name} — Profile Picture`,
        fileName: profile.profileImageName || 'profile.jpg',
      });
    },
    [profileImageUrl, profile.name, profile.profileImageName]
  );

  const openResumePreview = useCallback(
    (customUrl, customFileName) => {
      const url = customUrl || resumeUrl;
      if (!url) return;
      setAssetPreview({
        type: 'resume',
        url,
        title: customFileName || profile.resumeFileName || 'Resume.pdf',
        fileName: customFileName || profile.resumeFileName || 'Resume.pdf',
      });
    },
    [resumeUrl, profile.resumeFileName]
  );

  const closeAssetPreview = useCallback(() => setAssetPreview(null), []);
  const openEditModal = useCallback(() => setIsEditOpen(true), []);
  const closeEditModal = useCallback(() => setIsEditOpen(false), []);

  const monogram = useMemo(() => getMonogram(profile.name), [profile.name]);

  const value = useMemo(
    () => ({
      profile,
      monogram,
      profileImageUrl,
      resumeUrl,
      isHydrated,
      storageBackend,
      isEditOpen,
      openEditModal,
      closeEditModal,
      saveProfile,
      savePartialAsset,
      resetProfile,
      copyEmail,
      assetPreview,
      openImagePreview,
      openResumePreview,
      closeAssetPreview,
      toast,
      showToast,
      dismissToast,
    }),
    [
      profile,
      monogram,
      profileImageUrl,
      resumeUrl,
      isHydrated,
      storageBackend,
      isEditOpen,
      openEditModal,
      closeEditModal,
      saveProfile,
      savePartialAsset,
      resetProfile,
      copyEmail,
      assetPreview,
      openImagePreview,
      openResumePreview,
      closeAssetPreview,
      toast,
      showToast,
      dismissToast,
    ]
  );

  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>;
}

export function useProfile() {
  const ctx = useContext(ProfileContext);
  if (!ctx) {
    throw new Error('useProfile must be used inside a ProfileProvider.');
  }
  return ctx;
}
