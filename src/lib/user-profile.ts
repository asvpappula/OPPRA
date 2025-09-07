
import type { OnboardingFormValues } from "@/app/onboarding/page";

const USER_PROFILE_KEY = 'userProfile';

export function saveUserProfile(profile: OnboardingFormValues): void {
    if (typeof window !== 'undefined') {
        try {
            const profileJson = JSON.stringify(profile);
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
                return JSON.parse(profileJson) as OnboardingFormValues;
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
