
import type { OnboardingFormValues } from "@/app/onboarding/page";

const USER_PROFILE_KEY = 'userProfile';

function fileToSerializable(file: File): any {
    if (!file) return null;
    return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            resolve({
                name: file.name,
                size: file.size,
                type: file.type,
                lastModified: file.lastModified,
                content: e.target?.result,
            });
        };
        reader.readAsDataURL(file);
    });
}

function serializableToFile(fileObject: any): any | null {
     if (!fileObject) return null;
    return {
        name: fileObject.name,
        size: fileObject.size,
        type: fileObject.type,
        lastModified: fileObject.lastModified,
        content: fileObject.content,
    };
}


export async function saveUserProfile(profile: OnboardingFormValues): Promise<void> {
    if (typeof window !== 'undefined') {
        try {
            const profileWithTimestamp = {
                ...profile,
                lastUpdatedAt: new Date().toISOString(),
                resume: profile.resume ? await fileToSerializable(profile.resume) : null,
                coverLetter: profile.coverLetter ? await fileToSerializable(profile.coverLetter) : null,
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
                const parsedProfile = JSON.parse(profileJson);
                return {
                    ...parsedProfile,
                    resume: serializableToFile(parsedProfile.resume),
                    coverLetter: serializableToFile(parsedProfile.coverLetter),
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
