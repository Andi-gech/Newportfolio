
import {
  Dialog,
  DialogTrigger,
  DialogContent,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Eye } from "lucide-react";
import{ certificates}from "@/data/certificates"; // Assuming you have a JSON file with your certificates data

export default function Education() {
  return (
   <div className="p-6 space-y-6">
         <div className="flex items-center justify-between">
           <h2 className="text-2xl font-bold text-foreground">Certifications</h2>
           <Badge variant="secondary" className="bg-primary/10 text-primary">
             {certificates.length} Certificates
           </Badge>
         </div>
         
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
           {certificates.map((cert, index) => (
             <Card
               key={index}
               className="bg-vscode-editor border-border hover:border-primary/50 transition-all duration-300 group w-80 h-auto cursor-pointer hover:scale-105"
               style={{ minWidth: "280px" }}
             >
               <CardHeader className="py-3 px-4 flex flex-row items-center gap-4">
                 {cert.certificate && (
    <div className="relative group cursor-pointer">
     <Dialog>
       <DialogTrigger >
         <>
         <span  className="absolute inset-0 bg-black/60 text-white rounded-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-xs font-medium tracking-wide">
           <Eye className="w-4 h-4 mr-1" />
           click
         </span>
         <img
           src={cert.certificate}
           alt={cert.event}
           className="w-20 h-20 object-cover rounded-md border-2 border-primary shadow"
         />
         </>
       </DialogTrigger>
       <DialogContent  className="max-w-[90vw] max-h-[90vh] p-4">
         <img
           src={cert.certificate}
           alt={cert.event}
           className="w-full h-auto max-h-[80vh] object-contain rounded shadow-lg"
         />
       </DialogContent>
     </Dialog>
   
     
   </div>
   
   
   
                 )}
                 <div className="flex-1">
                   <CardTitle className="text-primary text-base line-clamp-2">{cert.event}</CardTitle>
                   <CardDescription className="text-xs line-clamp-2">{cert.organization}</CardDescription>
                   {cert.rank && (
                     <Badge className="mt-2 bg-primary text-primary-foreground text-xs px-2 py-1">
                       {cert.rank} Place
                     </Badge>
                   )}
                 </div>
               </CardHeader>
               <CardContent className="px-4 py-2">
                 <p className="text-xs text-muted-foreground mb-1">{cert.date}</p>
                 <p className="text-xs text-muted-foreground mb-1">{cert.reward}</p>
                 <p className="text-xs text-muted-foreground">{cert.description}</p>
               </CardContent>
             </Card>
           ))}
         </div>
       </div>
  )
}
