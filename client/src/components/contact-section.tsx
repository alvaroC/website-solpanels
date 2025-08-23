import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Phone, Mail, MapPin, Send, CheckCircle } from "lucide-react";

const contactSchema = z.object({
  name: z.string().min(2, "Namn måste vara minst 2 tecken"),
  email: z.string().email("Ange en giltig e-postadress"),
  phone: z.string().optional(),
  propertyType: z.string().min(1, "Välj typ av fastighet"),
  message: z.string().optional(),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function ContactSection() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      propertyType: "",
      message: "",
    },
  });

  const contactMutation = useMutation({
    mutationFn: async (data: ContactFormData) => {
      return await apiRequest("POST", "/api/contacts", data);
    },
    onSuccess: () => {
      toast({
        title: "Tack för din förfrågan!",
        description: "Vi kontaktar dig inom 24 timmar för att diskutera dina solenergi-behov.",
      });
      form.reset();
      queryClient.invalidateQueries({ queryKey: ["/api/contacts"] });
    },
    onError: (error) => {
      toast({
        title: "Ett fel uppstod",
        description: "Kunde inte skicka din förfrågan. Försök igen senare.",
        variant: "destructive",
      });
      console.error("Contact submission error:", error);
    },
  });

  const onSubmit = (data: ContactFormData) => {
    contactMutation.mutate(data);
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Telefon",
      value: "08-123 456 78"
    },
    {
      icon: Mail,
      title: "E-post",
      value: "info@nortvolt-solar.se"
    },
    {
      icon: MapPin,
      title: "Huvudkontor",
      value: "Solenergivägen 1, 115 21 Stockholm"
    }
  ];

  const coverageAreas = [
    "Stockholm", "Göteborg", "Malmö", "Uppsala", "Västerås", "Örebro"
  ];

  return (
    <section id="kontakt" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Kontakta Oss</h2>
          <p className="text-xl text-gray-600">Vi täcker hela Sverige med våra solenergilösningar</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <Card className="shadow-xl">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Få en Gratis Konsultation</h3>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Namn</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Ditt fullständiga namn" 
                              {...field}
                              data-testid="input-name"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>E-post</FormLabel>
                          <FormControl>
                            <Input 
                              type="email"
                              placeholder="din@email.se" 
                              {...field}
                              data-testid="input-email"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Telefon</FormLabel>
                          <FormControl>
                            <Input 
                              type="tel"
                              placeholder="070-123 45 67" 
                              {...field}
                              data-testid="input-phone"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="propertyType"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Typ av fastighet</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-property-type">
                                <SelectValue placeholder="Välj fastighetstyp" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="villa">Villa</SelectItem>
                              <SelectItem value="företag">Företag</SelectItem>
                              <SelectItem value="flerfamiljshus">Flerfamiljshus</SelectItem>
                              <SelectItem value="annat">Annat</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Meddelande</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Berätta om ditt projekt..." 
                              rows={4}
                              {...field}
                              data-testid="textarea-message"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <Button 
                      type="submit" 
                      className="w-full bg-green-primary hover:bg-green-accent text-white font-semibold py-4 px-8 shadow-lg hover:shadow-xl transition-all duration-300"
                      disabled={contactMutation.isPending}
                      data-testid="button-submit-contact"
                    >
                      <Send className="mr-2 h-4 w-4" />
                      {contactMutation.isPending ? "Skickar..." : "Skicka Förfrågan"}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>
          
          <div className="space-y-8">
            <Card className="shadow-xl">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Kontaktinformation</h3>
                <div className="space-y-4">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-green-primary rounded-lg flex items-center justify-center">
                        <info.icon className="text-white h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{info.title}</p>
                        <p className="text-gray-600">{info.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            
            <Card className="shadow-xl">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Täckningsområde</h3>
                <p className="text-gray-700 mb-4">Vi installerar solpaneler i hela Sverige med lokala team i:</p>
                <div className="grid grid-cols-2 gap-2 text-sm text-gray-600">
                  {coverageAreas.map((area, index) => (
                    <div key={index} className="flex items-center">
                      <CheckCircle className="text-green-primary mr-2 h-4 w-4" />
                      {area}
                    </div>
                  ))}
                </div>
                <p className="text-sm text-gray-500 mt-4 flex items-center">
                  <MapPin className="mr-1 h-4 w-4" />
                  Kontakta oss för att bekräfta tillgänglighet i ditt område
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
