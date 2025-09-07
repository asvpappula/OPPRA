
import type { OnboardingFormValues } from "@/app/onboarding/page";

const USER_PROFILE_KEY = 'userProfile';

function fileListToObject(fileList: FileList | undefined | null): any {
    if (!fileList || fileList.length === 0) {
        return null;
    }
    const file = fileList[0];
    // This is not a real File, just a plain object with file properties
    // that can be serialized.
    return {
        name: file.name,
        size: file.size,
        type: file.type,
        lastModified: file.lastModified,
    };
}

function objectToFile(fileObject: any): File | null {
     if (!fileObject) {
        return null;
    }
    // This is not a real File, but a mock that has the 'name' property
    // which is what we need to display it in the UI.
    // We cannot fully reconstruct a File object from JSON.
    return {
        name: fileObject.name,
        size: fileObject.size,
        type: fileObject.type,
        lastModified: fileObject.lastModified,
    } as File;
}


export function saveUserProfile(profile: OnboardingFormValues): void {
    if (typeof window !== 'undefined') {
        try {
            const profileWithTimestamp = {
                ...profile,
                lastUpdatedAt: new Date().toISOString(),
                // Convert FileLists to serializable objects before saving
                resume: fileListToObject(profile.resume),
                coverLetter: fileListToObject(profile.coverLetter),
            };
            const profileJson = JSON.stringify(profileWithTimestamp);
            localStorage.setItem(USER_PROFILE_KEY, profileJson);
        } catch (error) {
            console.error("Failed to save user profile to localStorage:", error);
        }
    }
}

export function getUserProfile(): OnboardingFormValues | null {
    if (typeof window !== 'undefined') {
        try {
            const profileJson = localStorage.getItem(USER_PROFILE_KEY);
            if (profileJson) {
                const parsedProfile = JSON.parse(profileJson) as any;
                // Convert serialized file objects back to something that looks like a File
                return {
                    ...parsedProfile,
                    resume: objectToFile(parsedProfile.resume),
                    coverLetter: objectToFile(parsedProfile.coverLetter),
                } as OnboardingFormValues;
            }
            return null;
        } catch (error) {
            console.error("Failed to retrieve user profile from localStorage:", error);
            return null;
        }
    }
    return null;
}

export function clearUserProfile(): void {
    if (typeof window !== 'undefined') {
        try {
            localStorage.removeItem(USER_PROFILE_KEY);
        } catch (error) {
            console.error("Failed to clear user profile from localStorage:", error);
        }
    }
}
