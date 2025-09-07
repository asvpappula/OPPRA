
import type { OnboardingFormValues } from "@/app/onboarding/page";

const USER_PROFILE_KEY = 'userProfile';

function fileListToObject(fileList: FileList | undefined | null): any {
    if (!fileList || fileList.length === 0) {
        return null;
    }
    const file = fileList[0];
    return {
        name: file.name,
        size: file.size,
        type: file.type,
        lastModified: file.lastModified,
    };
}

function objectToFileList(fileObject: any): FileList | null {
    if (!fileObject) {
        return null;
    }
    const dataTransfer = new DataTransfer();
    // Note: This creates a file-like object, but not a real File.
    // This is a limitation of dealing with File objects and serialization.
    // For the purpose of displaying info, this is sufficient.
    const file = new File([], fileObject.name, { type: fileObject.type, lastModified: fileObject.lastModified });
    dataTransfer.items.add(file);
    return dataTransfer.files;
}

export function saveUserProfile(profile: OnboardingFormValues): void {
    if (typeof window !== 'undefined') {
        try {
            const profileWithTimestamp = {
                ...profile,
                lastUpdatedAt: new Date().toISOString(),
                // Convert FileLists to serializable objects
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
                // Convert serialized file objects back to something resembling a FileList
                return {
                    ...parsedProfile,
                    resume: objectToFileList(parsedProfile.resume),
                    coverLetter: objectToFileList(parsedProfile.coverLetter),
                }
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
