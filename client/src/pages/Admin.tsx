import React, { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { LogIn, LogOut, MessageSquare, User, Mail, Calendar } from "lucide-react";

// Mock data to replace database during demo
const MOCK_CONTACTS = [
  { id: 1, name: "John Smith", email: "john@example.com", message: "Interested in a demo for my clinic.", date: "2026-01-25" },
  { id: 2, name: "Maria Garcia", email: "m.garcia@healthcare.org", message: "Looking for bilingual support services.", date: "2026-01-26" },
  { id: 3, name: "Robert Chen", email: "rchen@medtech.com", message: "Requesting pricing for management solutions.", date: "2026-01-27" },
  { id: 4, name: "Sarah Wilson", email: "sarah.w@hospitallogistics.net", message: "Can you provide more info on your implementation process?", date: "2026-01-28" },
];

export default function AdminPanel() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [, setLocation] = useLocation();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === "planet" && password === "imax") {
      setIsLoggedIn(true);
      setError("");
    } else {
      setError("Invalid username or password");
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center bg-slate-50 px-4">
        <Card className="w-full max-w-md shadow-2xl border-transparent">
          <CardHeader className="space-y-1 text-center">
            <div className="mx-auto h-12 w-12 rounded-xl bg-indigo-600 flex items-center justify-center text-white mb-4">
              <LogIn className="h-6 w-6" />
            </div>
            <CardTitle className="text-2xl font-bold">Admin Portal</CardTitle>
            <p className="text-sm text-slate-500">Enter your credentials to access the dashboard</p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Username</label>
                <Input 
                  type="text" 
                  placeholder="Username" 
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="h-12"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Password</label>
                <Input 
                  type="password" 
                  placeholder="••••••••" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-12"
                />
              </div>
              {error && <p className="text-sm text-red-500 font-medium">{error}</p>}
              <Button type="submit" className="w-full h-12 bg-indigo-600 hover:bg-indigo-700 text-white font-bold">
                Login
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">System Inbox</h1>
            <p className="text-slate-500 font-medium">Temporary demo storage — cleared on refresh</p>
          </div>
          <Button 
            variant="ghost" 
            onClick={() => setIsLoggedIn(false)}
            className="gap-2 text-slate-500 hover:text-red-600 hover:bg-red-50 transition-colors"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </Button>
        </div>

        <div className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
          <div className="p-8 border-b border-slate-50 bg-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600">
                <MessageSquare className="h-5 w-5" />
              </div>
              <h2 className="text-xl font-bold text-slate-900">Recent Inquiries</h2>
            </div>
            <span className="text-xs font-bold bg-slate-100 text-slate-500 px-3 py-1 rounded-full uppercase tracking-widest">
              Live Feed
            </span>
          </div>
          
          <div className="overflow-x-auto">
            <Table>
              <TableHeader className="bg-slate-50/50">
                <TableRow className="hover:bg-transparent border-none">
                  <TableHead className="px-8 py-5 font-bold text-slate-400 uppercase text-[11px] tracking-widest">Sender Details</TableHead>
                  <TableHead className="px-8 py-5 font-bold text-slate-400 uppercase text-[11px] tracking-widest">Inquiry Content</TableHead>
                  <TableHead className="px-8 py-5 font-bold text-slate-400 uppercase text-[11px] tracking-widest text-right">Received</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {MOCK_CONTACTS.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={3} className="h-64 text-center text-slate-400 font-medium">
                      No inquiries found. Submit a form on the contact page to see it here!
                    </TableCell>
                  </TableRow>
                ) : (
                  MOCK_CONTACTS.map((contact) => (
                    <TableRow key={contact.id} className="hover:bg-slate-50/30 transition-colors border-slate-50">
                      <TableCell className="px-8 py-6">
                        <div className="flex flex-col">
                          <span className="font-bold text-slate-900 text-lg">{contact.name}</span>
                          <span className="text-indigo-500 text-sm font-medium">{contact.email}</span>
                        </div>
                      </TableCell>
                      <TableCell className="px-8 py-6">
                        <p className="text-slate-600 leading-relaxed max-w-md">
                          {contact.message}
                        </p>
                      </TableCell>
                      <TableCell className="px-8 py-6 text-right">
                        <span className="text-slate-400 font-bold text-sm bg-slate-50 px-3 py-1 rounded-lg">
                          {contact.date}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>
    </div>
  );
}
