import { Comment } from "@/types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";

interface CommentsFeedProps {
  comments: Comment[];
}

export function CommentsFeed({ comments }: CommentsFeedProps) {
  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case "positive":
        return "bg-green-100 text-green-800 hover:bg-green-100";
      case "negative":
        return "bg-red-100 text-red-800 hover:bg-red-100";
      default:
        return "bg-slate-100 text-slate-800 hover:bg-slate-100";
    }
  };

  const getSentimentLabel = (sentiment: string) => {
    switch (sentiment) {
      case "positive":
        return "Positivo";
      case "negative":
        return "Negativo";
      default:
        return "Neutral";
    }
  }

  return (
    <Card className="col-span-4">
      <CardHeader>
        <CardTitle>Feed de Comentarios PRO</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-8">
          {comments.map((comment) => (
            <div key={comment.id} className="flex items-start">
              <Avatar className="h-9 w-9">
                <AvatarImage src={`/avatars/${Math.floor(Math.random() * 5) + 1}.png`} alt="Avatar" />
                <AvatarFallback>{comment.userName.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="ml-4 space-y-1 w-full">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium leading-none">{comment.userName}</p>
                    <span className="text-xs text-muted-foreground">({comment.userRole})</span>
                  </div>
                  <Badge variant="outline" className={getSentimentColor(comment.sentiment)}>
                    {getSentimentLabel(comment.sentiment)}
                  </Badge>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {comment.content}
                </p>
                <div className="flex items-center gap-4 text-xs text-muted-foreground mt-1">
                   <span>{new Date(comment.timestamp).toLocaleDateString()}</span>
                   <span>{comment.likes} Me gusta</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
