import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Plus,
  Pencil,
  Trash2,
  Loader2,
  Briefcase,
  LogOut,
  MapPin,
  Clock,
} from "lucide-react";

interface JobListing {
  id: string;
  title: string;
  location: string;
  employment_type: string;
  description: string;
  requirements: string[];
  benefits: string[];
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

const emptyJob: Omit<JobListing, "id" | "created_at" | "updated_at"> = {
  title: "",
  location: "",
  employment_type: "Vollzeit",
  description: "",
  requirements: [],
  benefits: [],
  is_active: true,
};

const Admin = () => {
  const { user, isAdmin, loading, signOut } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [jobs, setJobs] = useState<JobListing[]>([]);
  const [isLoadingJobs, setIsLoadingJobs] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [editingJob, setEditingJob] = useState<JobListing | null>(null);
  const [formData, setFormData] = useState(emptyJob);
  const [requirementsText, setRequirementsText] = useState("");
  const [benefitsText, setBenefitsText] = useState("");
  const [deleteJobId, setDeleteJobId] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && !user) {
      navigate("/admin/login");
    } else if (!loading && user && !isAdmin) {
      toast({
        title: "Zugriff verweigert",
        description: "Sie haben keine Admin-Berechtigung.",
        variant: "destructive",
      });
      navigate("/");
    }
  }, [user, isAdmin, loading, navigate, toast]);

  useEffect(() => {
    if (isAdmin) {
      fetchJobs();
    }
  }, [isAdmin]);

  const fetchJobs = async () => {
    try {
      const { data, error } = await supabase
        .from("job_listings")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setJobs(data || []);
    } catch (error) {
      if (import.meta.env.DEV) console.error("Error fetching jobs:", error);
      toast({
        title: "Fehler",
        description: "Stellenangebote konnten nicht geladen werden.",
        variant: "destructive",
      });
    } finally {
      setIsLoadingJobs(false);
    }
  };

  const handleOpenDialog = (job?: JobListing) => {
    if (job) {
      setEditingJob(job);
      setFormData({
        title: job.title,
        location: job.location,
        employment_type: job.employment_type,
        description: job.description,
        requirements: job.requirements,
        benefits: job.benefits,
        is_active: job.is_active,
      });
      setRequirementsText(job.requirements.join("\n"));
      setBenefitsText(job.benefits.join("\n"));
    } else {
      setEditingJob(null);
      setFormData(emptyJob);
      setRequirementsText("");
      setBenefitsText("");
    }
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setEditingJob(null);
    setFormData(emptyJob);
    setRequirementsText("");
    setBenefitsText("");
  };

  const handleSave = async () => {
    if (!formData.title || !formData.location || !formData.description) {
      toast({
        title: "Fehler",
        description: "Bitte füllen Sie alle Pflichtfelder aus.",
        variant: "destructive",
      });
      return;
    }

    setIsSaving(true);

    const requirements = requirementsText
      .split("\n")
      .map((r) => r.trim())
      .filter((r) => r.length > 0);
    const benefits = benefitsText
      .split("\n")
      .map((b) => b.trim())
      .filter((b) => b.length > 0);

    const jobData = {
      title: formData.title,
      location: formData.location,
      employment_type: formData.employment_type,
      description: formData.description,
      requirements,
      benefits,
      is_active: formData.is_active,
    };

    try {
      if (editingJob) {
        const { error } = await supabase
          .from("job_listings")
          .update(jobData)
          .eq("id", editingJob.id);

        if (error) throw error;

        toast({
          title: "Gespeichert",
          description: "Stellenangebot wurde aktualisiert.",
        });
      } else {
        const { error } = await supabase.from("job_listings").insert([jobData]);

        if (error) throw error;

        toast({
          title: "Erstellt",
          description: "Neues Stellenangebot wurde erstellt.",
        });
      }

      handleCloseDialog();
      fetchJobs();
    } catch (error) {
      if (import.meta.env.DEV) console.error("Error saving job:", error);
      toast({
        title: "Fehler",
        description: "Stellenangebot konnte nicht gespeichert werden.",
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteJobId) return;

    try {
      const { error } = await supabase
        .from("job_listings")
        .delete()
        .eq("id", deleteJobId);

      if (error) throw error;

      toast({
        title: "Gelöscht",
        description: "Stellenangebot wurde gelöscht.",
      });

      setDeleteJobId(null);
      fetchJobs();
    } catch (error) {
      if (import.meta.env.DEV) console.error("Error deleting job:", error);
      toast({
        title: "Fehler",
        description: "Stellenangebot konnte nicht gelöscht werden.",
        variant: "destructive",
      });
    }
  };

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  if (loading || !isAdmin) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20 pb-20">
        <div className="container mx-auto px-6 lg:px-12 py-12">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">
                Stellenangebote verwalten
              </h1>
              <p className="text-muted-foreground">
                Erstellen, bearbeiten und verwalten Sie Ihre Stellenangebote.
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button onClick={() => handleOpenDialog()}>
                    <Plus className="w-4 h-4 mr-2" />
                    Neue Stelle
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>
                      {editingJob
                        ? "Stellenangebot bearbeiten"
                        : "Neues Stellenangebot"}
                    </DialogTitle>
                  </DialogHeader>
                  <div className="space-y-6 py-4">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="title">Titel *</Label>
                        <Input
                          id="title"
                          value={formData.title}
                          onChange={(e) =>
                            setFormData({ ...formData, title: e.target.value })
                          }
                          placeholder="z.B. Projektingenieur Elektrotechnik"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="location">Standort *</Label>
                        <Input
                          id="location"
                          value={formData.location}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              location: e.target.value,
                            })
                          }
                          placeholder="z.B. Lüdinghausen / Remote"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="employment_type">Beschäftigungsart</Label>
                      <Input
                        id="employment_type"
                        value={formData.employment_type}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            employment_type: e.target.value,
                          })
                        }
                        placeholder="z.B. Vollzeit, Teilzeit, Freelance"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="description">Beschreibung *</Label>
                      <Textarea
                        id="description"
                        value={formData.description}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            description: e.target.value,
                          })
                        }
                        placeholder="Beschreiben Sie die Position..."
                        rows={4}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="requirements">
                        Anforderungen (eine pro Zeile)
                      </Label>
                      <Textarea
                        id="requirements"
                        value={requirementsText}
                        onChange={(e) => setRequirementsText(e.target.value)}
                        placeholder="Abgeschlossenes Studium&#10;Erfahrung in Projektmanagement&#10;Teamfähigkeit"
                        rows={4}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="benefits">Benefits (eine pro Zeile)</Label>
                      <Textarea
                        id="benefits"
                        value={benefitsText}
                        onChange={(e) => setBenefitsText(e.target.value)}
                        placeholder="Flexible Arbeitszeiten&#10;Home-Office möglich&#10;Weiterbildung"
                        rows={4}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Aktiv</Label>
                        <p className="text-sm text-muted-foreground">
                          Nur aktive Stellen werden öffentlich angezeigt.
                        </p>
                      </div>
                      <Switch
                        checked={formData.is_active}
                        onCheckedChange={(checked) =>
                          setFormData({ ...formData, is_active: checked })
                        }
                      />
                    </div>

                    <div className="flex justify-end gap-3 pt-4">
                      <Button variant="outline" onClick={handleCloseDialog}>
                        Abbrechen
                      </Button>
                      <Button onClick={handleSave} disabled={isSaving}>
                        {isSaving ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Speichern...
                          </>
                        ) : (
                          "Speichern"
                        )}
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>

              <Button variant="outline" onClick={handleSignOut}>
                <LogOut className="w-4 h-4 mr-2" />
                Abmelden
              </Button>
            </div>
          </div>

          {/* Job List */}
          {isLoadingJobs ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : jobs.length === 0 ? (
            <div className="bg-card border border-dashed border-border rounded-2xl p-12 text-center">
              <Briefcase className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">
                Keine Stellenangebote
              </h3>
              <p className="text-muted-foreground mb-6">
                Erstellen Sie Ihr erstes Stellenangebot.
              </p>
              <Button onClick={() => handleOpenDialog()}>
                <Plus className="w-4 h-4 mr-2" />
                Neue Stelle erstellen
              </Button>
            </div>
          ) : (
            <div className="grid gap-4">
              {jobs.map((job) => (
                <div
                  key={job.id}
                  className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-foreground">
                          {job.title}
                        </h3>
                        <span
                          className={`px-2 py-0.5 text-xs font-medium rounded-full ${
                            job.is_active
                              ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                              : "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400"
                          }`}
                        >
                          {job.is_active ? "Aktiv" : "Inaktiv"}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {job.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {job.employment_type}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleOpenDialog(job)}
                      >
                        <Pencil className="w-4 h-4 mr-1" />
                        Bearbeiten
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-destructive hover:text-destructive"
                        onClick={() => setDeleteJobId(job.id)}
                      >
                        <Trash2 className="w-4 h-4 mr-1" />
                        Löschen
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!deleteJobId} onOpenChange={() => setDeleteJobId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Stellenangebot löschen?</AlertDialogTitle>
            <AlertDialogDescription>
              Diese Aktion kann nicht rückgängig gemacht werden. Das
              Stellenangebot wird dauerhaft gelöscht.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Abbrechen</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Löschen
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default Admin;
