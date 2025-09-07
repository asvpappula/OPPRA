
import { useToast } from './use-toast';

export const useFileViewer = () => {
    const { toast } = useToast();

    const viewFile = (content: string | undefined | null, type: string | undefined | null) => {
        if (!content || !type) {
            toast({
                title: "File Not Found",
                description: "The file could not be found in your profile.",
                variant: "destructive",
            });
            return;
        }
        
        const newWindow = window.open();
        if (newWindow) {
            if (type.startsWith('image/')) {
                newWindow.document.write(`<img src="${content}" style="width:100%;">`);
            } else if (type === 'application/pdf') {
                newWindow.document.write(`<iframe src="${content}" style="width:100%; height:100%;" frameborder="0"></iframe>`);
            } else {
                 newWindow.document.write('Preview is not available for this file type.');
            }
        } else {
             toast({
                title: "Popup Blocked",
                description: "Please allow popups for this site to view the file.",
                variant: "destructive",
            });
        }
    };

    return { viewFile };
};
