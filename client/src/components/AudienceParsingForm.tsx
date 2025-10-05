import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Search, Download, Upload, Hash } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useTranslate } from "@/i18n";

export default function AudienceParsingForm() {
  const { t } = useTranslate();
  const [channels, setChannels] = useState("");
  const [filterLikes, setFilterLikes] = useState(true);
  const [filterComments, setFilterComments] = useState(true);
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target?.result as string;
        setChannels(text);
        setUploadedFile(file.name);
      };
      reader.readAsText(file);
    }
  };

  const handleParse = () => {
    console.log("Parsing audience with filters:", { channels, filterLikes, filterComments });
  };

  const handleExport = () => {
    console.log("Exporting parsed audience");
  };

  const channelCount = channels.split('\n').filter(line => line.trim()).length;

  return (
    <Card className="p-6 neumorphic-card">
      <div className="space-y-6">
        <div>
          <h3 className="text-base font-semibold mb-4 text-foreground/90" data-testid="text-audience-title">{t.audienceParsing.form.title}</h3>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="channels" data-testid="text-label-channels">{t.audienceParsing.form.channelList}</Label>
              
              <div className="border-2 border-dashed border-border rounded-lg p-4 text-center hover-elevate active-elevate-2 mb-3">
                <input
                  id="file-upload"
                  type="file"
                  accept=".txt,.csv"
                  onChange={handleFileUpload}
                  className="hidden"
                  data-testid="input-file-upload"
                />
                <label htmlFor="file-upload" className="cursor-pointer">
                  <Upload className="w-6 h-6 mx-auto mb-2 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">
                    {uploadedFile ? (
                      <span className="text-foreground font-medium" data-testid="text-uploaded-file">{uploadedFile}</span>
                    ) : (
                      "Загрузить список из файла (.txt или .csv)"
                    )}
                  </p>
                </label>
              </div>

              <Textarea
                id="channels"
                placeholder={t.audienceParsing.form.channelListPlaceholder}
                value={channels}
                onChange={(e) => setChannels(e.target.value)}
                rows={6}
                data-testid="textarea-channels"
              />
              {channelCount > 0 && (
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="flex items-center gap-1" data-testid="badge-channel-count">
                    <Hash className="w-3 h-3" />
                    {channelCount} {channelCount === 1 ? 'канал' : channelCount < 5 ? 'канала' : 'каналов'}
                  </Badge>
                </div>
              )}
            </div>

            <div className="space-y-3">
              <Label data-testid="text-label-criteria">{t.audienceParsing.form.engagement}</Label>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="likes"
                    checked={filterLikes}
                    onCheckedChange={(checked) => setFilterLikes(checked as boolean)}
                    data-testid="checkbox-likes"
                  />
                  <Label htmlFor="likes" className="font-normal cursor-pointer">
                    {t.audienceParsing.form.usersWhoReact}
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="comments"
                    checked={filterComments}
                    onCheckedChange={(checked) => setFilterComments(checked as boolean)}
                    data-testid="checkbox-comments"
                  />
                  <Label htmlFor="comments" className="font-normal cursor-pointer">
                    {t.audienceParsing.form.usersWhoComment}
                  </Label>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <Button onClick={handleParse} className="flex-1 rounded-xl" data-testid="button-parse-audience">
            <Search className="w-4 h-4 mr-2" />
            {t.audienceParsing.form.parseButton}
          </Button>
          <Button onClick={handleExport} variant="outline" className="rounded-xl" data-testid="button-export-audience">
            <Download className="w-4 h-4 mr-2" />
            {t.audienceParsing.form.exportButton}
          </Button>
        </div>
      </div>
    </Card>
  );
}
