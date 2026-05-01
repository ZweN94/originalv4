import { useState } from "react";
import { z } from "zod";
import { Loader2, Upload, CheckCircle2, FileText, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

// PHP-Endpoint auf Hostinger. Pfad ist relativ -> funktioniert sowohl im
// Lovable-Preview (404 -> Fehlermeldung) als auch live auf Hostinger.
const APPLICATION_ENDPOINT = "/api/bewerbung.php";

const MAX_CV_BYTES = 10 * 1024 * 1024; // 10 MB

const schema = z.object({
  full_name: z.string().trim().min(2, "Bitte Namen angeben").max(120),
  email: z.string().trim().email("Ungültige E-Mail-Adresse").max(255),
  phone: z
    .string()
    .trim()
    .max(40)
    .optional()
    .or(z.literal("")),
  message: z.string().trim().max(2000).optional().or(z.literal("")),
});

interface Props {
  jobId?: string;
  jobTitle: string;
  trigger: React.ReactNode;
}

const ApplicationDialog = ({ jobId, jobTitle, trigger }: Props) => {
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [cv, setCv] = useState<File | null>(null);
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    message: "",
  });

  const reset = () => {
    setForm({ full_name: "", email: "", phone: "", message: "" });
    setCv(null);
    setSuccess(false);
  };

  const handleCvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.type !== "application/pdf") {
      toast({
        title: "Nur PDF erlaubt",
        description: "Bitte lade deinen Lebenslauf als PDF hoch.",
        variant: "destructive",
      });
      e.target.value = "";
      return;
    }
    if (file.size > MAX_CV_BYTES) {
      toast({
        title: "Datei zu groß",
        description: "Maximale Dateigröße: 10 MB.",
        variant: "destructive",
      });
      e.target.value = "";
      return;
    }
    setCv(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      toast({
        title: "Bitte Eingaben prüfen",
        description: parsed.error.issues[0]?.message ?? "Ungültige Eingabe",
        variant: "destructive",
      });
      return;
    }
    if (!cv) {
      toast({
        title: "Lebenslauf fehlt",
        description: "Bitte lade deinen Lebenslauf als PDF hoch.",
        variant: "destructive",
      });
      return;
    }

    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.append("full_name", parsed.data.full_name);
      fd.append("email", parsed.data.email);
      if (parsed.data.phone) fd.append("phone", parsed.data.phone);
      if (parsed.data.message) fd.append("message", parsed.data.message);
      fd.append("job_title", jobTitle);
      if (jobId) fd.append("job_id", jobId);
      fd.append("website", ""); // Honeypot – Bots füllen es aus
      fd.append("cv", cv);

      const res = await fetch(APPLICATION_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: fd,
      });

      // Wenn das PHP-Skript noch nicht auf Hostinger liegt, kommt HTML/404 zurück.
      const contentType = res.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) {
        throw new Error(
          "Endpoint nicht erreichbar. Im Lovable-Preview ist das Bewerbungsformular nicht funktionsfähig – das Senden läuft erst auf jahn-projektpartner.de (Hostinger)."
        );
      }

      const data = await res.json().catch(() => null);

      if (!res.ok) {
        const msg =
          (data && (data.message || data.error)) ||
          `Senden fehlgeschlagen (Status ${res.status}).`;
        throw new Error(msg);
      }

      setSuccess(true);
      toast({
        title: "Bewerbung gesendet",
        description: "Vielen Dank! Wir melden uns bei dir.",
      });
    } catch (err) {
      if (import.meta.env.DEV) console.error("Application error:", err);
      toast({
        title: "Fehler beim Senden",
        description:
          err instanceof Error ? err.message : "Bitte versuche es später erneut.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(v) => {
        setOpen(v);
        if (!v) setTimeout(reset, 300);
      }}
    >
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
        {success ? (
          <div className="py-8 text-center space-y-4">
            <div className="mx-auto w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8 text-primary" />
            </div>
            <DialogHeader>
              <DialogTitle className="text-center">Bewerbung erhalten</DialogTitle>
              <DialogDescription className="text-center">
                Vielen Dank für deine Bewerbung als <strong>{jobTitle}</strong>.
                Wir prüfen deine Unterlagen und melden uns zeitnah.
              </DialogDescription>
            </DialogHeader>
            <Button onClick={() => setOpen(false)} className="mt-2">
              Schließen
            </Button>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle>Bewerbung: {jobTitle}</DialogTitle>
              <DialogDescription>
                Fülle das Formular aus und lade deinen Lebenslauf als PDF hoch.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-4 mt-2">
              <div className="space-y-2">
                <Label htmlFor="full_name">Name *</Label>
                <Input
                  id="full_name"
                  required
                  maxLength={120}
                  value={form.full_name}
                  onChange={(e) =>
                    setForm({ ...form, full_name: e.target.value })
                  }
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">E-Mail *</Label>
                <Input
                  id="email"
                  type="email"
                  required
                  maxLength={255}
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Telefon</Label>
                <Input
                  id="phone"
                  type="tel"
                  maxLength={40}
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Nachricht</Label>
                <Textarea
                  id="message"
                  rows={4}
                  maxLength={2000}
                  placeholder="Erzähl uns kurz etwas über dich..."
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="cv">Lebenslauf (PDF) *</Label>
                {cv ? (
                  <div className="flex items-center gap-2 p-3 bg-muted rounded-lg">
                    <FileText className="w-4 h-4 text-primary flex-shrink-0" />
                    <span className="text-sm flex-1 truncate">{cv.name}</span>
                    <button
                      type="button"
                      onClick={() => setCv(null)}
                      className="text-muted-foreground hover:text-foreground"
                      aria-label="Datei entfernen"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <label
                    htmlFor="cv"
                    className="flex flex-col items-center justify-center gap-2 p-6 border-2 border-dashed border-border rounded-lg cursor-pointer hover:border-primary/50 hover:bg-muted/30 transition-colors"
                  >
                    <Upload className="w-6 h-6 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">
                      PDF auswählen (max. 10 MB)
                    </span>
                  </label>
                )}
                <Input
                  id="cv"
                  type="file"
                  accept="application/pdf"
                  className="hidden"
                  onChange={handleCvChange}
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-2 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setOpen(false)}
                  className="sm:flex-1"
                >
                  Abbrechen
                </Button>
                <Button type="submit" disabled={submitting} className="sm:flex-1">
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Wird gesendet...
                    </>
                  ) : (
                    "Bewerbung senden"
                  )}
                </Button>
              </div>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default ApplicationDialog;
