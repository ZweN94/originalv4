import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { MapPin, Clock, CheckCircle, ArrowRight, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import ScrollReveal from "@/components/ScrollReveal";
import { useToast } from "@/hooks/use-toast";

interface JobListing {
  id: string;
  title: string;
  location: string;
  employment_type: string;
  description: string;
  requirements: string[];
  benefits: string[];
}

const EMAIL = "bewerbung@jahn-projektpartner.de";

const ApplySection = ({ jobTitle }: { jobTitle: string }) => {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      toast({
        title: "E-Mail kopiert",
        description: "Die E-Mail-Adresse wurde in die Zwischenablage kopiert.",
      });
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      if (import.meta.env.DEV) console.error("Failed to copy:", error);
    }
  };

  const handleApply = () => {
    window.location.href = `mailto:${EMAIL}?subject=Bewerbung: ${encodeURIComponent(jobTitle)}`;
  };

  return (
    <div className="pt-4 flex flex-col gap-3 md:gap-4">
      <Button size="default" className="group w-full sm:w-auto" onClick={handleApply}>
        Jetzt bewerben
        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
      </Button>
      <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-xs sm:text-sm text-muted-foreground">
        <span>oder per E-Mail:</span>
        <button
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-muted rounded-lg hover:bg-muted/80 transition-colors font-medium text-foreground text-xs sm:text-sm"
        >
          <span className="truncate">{EMAIL}</span>
          {copied ? (
            <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-green-500 flex-shrink-0" />
          ) : (
            <Copy className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
          )}
        </button>
      </div>
    </div>
  );
};

const JobListings = () => {
  const [jobs, setJobs] = useState<JobListing[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedJob, setExpandedJob] = useState<string | null>(null);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const { data, error } = await supabase
          .from("job_listings")
          .select("id, title, location, employment_type, description, requirements, benefits")
          .eq("is_active", true)
          .order("created_at", { ascending: false });

        if (error) throw error;
        setJobs(data || []);
      } catch (error) {
        if (import.meta.env.DEV) console.error("Error fetching jobs:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  if (loading) {
    return (
      <div className="bg-card border border-dashed border-primary/30 rounded-2xl p-12 text-center animate-pulse">
        <div className="w-12 h-12 bg-muted rounded-full mx-auto mb-4" />
        <div className="h-4 bg-muted rounded w-48 mx-auto mb-2" />
        <div className="h-3 bg-muted rounded w-32 mx-auto" />
      </div>
    );
  }

  if (jobs.length === 0) {
    return (
      <div className="bg-card border border-dashed border-primary/30 rounded-2xl p-12 text-center">
        <div className="text-5xl mb-4">🔍</div>
        <p className="text-muted-foreground text-lg mb-2">
          Aktuelle Stellenangebote werden bald hier veröffentlicht.
        </p>
        <p className="text-sm text-muted-foreground">
          Initiativbewerbungen sind jederzeit willkommen!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {jobs.map((job) => (
          <div
            key={job.id}
            className={`bg-card border rounded-2xl overflow-hidden transition-all duration-300 ${
              expandedJob === job.id
                ? "border-primary shadow-lg"
                : "border-border hover:border-primary/30 hover:shadow-md"
            }`}
          >
            {/* Job Header */}
            <div
              className="p-4 md:p-6 cursor-pointer"
              onClick={() =>
                setExpandedJob(expandedJob === job.id ? null : job.id)
              }
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 md:gap-4">
                <div>
                  <h3 className="text-lg md:text-xl font-semibold text-foreground mb-1.5 md:mb-2">
                    {job.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-3 md:gap-4 text-xs md:text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 md:w-4 md:h-4 text-primary" />
                      {job.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 md:w-4 md:h-4 text-primary" />
                      {job.employment_type}
                    </span>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="w-full md:w-auto mt-2 md:mt-0">
                  Details anzeigen
                  <ArrowRight
                    className={`ml-2 w-3.5 h-3.5 md:w-4 md:h-4 transition-transform ${
                      expandedJob === job.id ? "rotate-90" : ""
                    }`}
                  />
                </Button>
              </div>
            </div>

            {/* Expanded Content */}
            {expandedJob === job.id && (
              <div className="px-4 md:px-6 pb-4 md:pb-6 pt-0 border-t border-border">
                <div className="pt-4 md:pt-6 space-y-4 md:space-y-6">
                  {/* Description */}
                  <div>
                    <h4 className="text-sm md:text-base font-medium text-foreground mb-1.5 md:mb-2">
                      Über die Position
                    </h4>
                    <p className="text-sm md:text-base text-muted-foreground whitespace-pre-line">
                      {job.description}
                    </p>
                  </div>

                  {/* Requirements */}
                  {job.requirements && job.requirements.length > 0 && (
                    <div>
                      <h4 className="text-sm md:text-base font-medium text-foreground mb-2 md:mb-3">
                        Anforderungen
                      </h4>
                      <ul className="space-y-1.5 md:space-y-2">
                        {job.requirements.map((req, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-xs md:text-sm text-muted-foreground"
                          >
                            <CheckCircle className="w-3.5 h-3.5 md:w-4 md:h-4 text-primary mt-0.5 flex-shrink-0" />
                            <span>{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Benefits */}
                  {job.benefits && job.benefits.length > 0 && (
                    <div>
                      <h4 className="text-sm md:text-base font-medium text-foreground mb-2 md:mb-3">
                        Was wir bieten
                      </h4>
                      <ul className="space-y-1.5 md:space-y-2">
                        {job.benefits.map((benefit, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-xs md:text-sm text-muted-foreground"
                          >
                            <span className="text-primary">✓</span>
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Apply Button */}
                  <ApplySection jobTitle={job.title} />
                </div>
              </div>
            )}
          </div>
      ))}
    </div>
  );
};

export default JobListings;
