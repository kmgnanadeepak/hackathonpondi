import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Languages } from "lucide-react";

interface LanguageSelectionProps {
  isOpen: boolean;
  onSelect: (language: string) => void;
}

const languages = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिंदी' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी' },
  { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు' }
];

const LanguageSelection = ({ isOpen, onSelect }: LanguageSelectionProps) => {
  return (
    <Dialog open={isOpen}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-primary">
            <Languages className="w-5 h-5" />
            Select Your Language
          </DialogTitle>
          <DialogDescription>
            Choose your preferred language to continue
          </DialogDescription>
        </DialogHeader>
        
        <div className="grid grid-cols-1 gap-3 mt-4">
          {languages.map((language) => (
            <Button
              key={language.code}
              variant="outline"
              className="justify-start h-auto p-4 border-2 hover:border-primary hover:bg-accent"
              onClick={() => onSelect(language.code)}
            >
              <div className="text-left">
                <div className="font-medium">{language.name}</div>
                <div className="text-sm text-muted-foreground">{language.nativeName}</div>
              </div>
            </Button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default LanguageSelection;