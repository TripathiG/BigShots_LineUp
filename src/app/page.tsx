"use client";

import { useState, type FormEvent } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Clock, IndianRupee, MapPin, UserPlus, UserX, Users, History, Lock, Unlock, Link as LinkIcon, Star, RefreshCw } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

// Define the type for a single player
type Player = {
  id: number;
  name: string;
};

// Define the type for a history log entry
type HistoryEntry = {
  type: 'add' | 'remove' | 'reset';
  playerName?: string;
  timestamp: number;
  reason?: string;
  message?: string;
};

// Initial list of players for the match
const initialPlayers: Player[] = [
  { id: 1, name: "Shivam Tripathi" },
  { id: 2, name: "Shobhit Kaushik" },
  { id: 3, name: "Archit Tyagi" },
  { id: 4, name: "Aman Shrotriya" },
  { id: 5, name: "Kuldeep Kumar" },
  { id: 6, name: "Ajeet Kumar" },
];

// The main component for the application's home page
export default function Home() {
  // --- STATE MANAGEMENT ---
  // Holds the current list of players
  const [players, setPlayers] = useState<Player[]>(initialPlayers);
  // Holds the name of the new player being added
  const [newPlayerName, setNewPlayerName] = useState('');
  // Holds the player object to be removed, which triggers the confirmation dialog
  const [playerToRemove, setPlayerToRemove] = useState<Player | null>(null);
  // Holds the reason for player removal
  const [removalReason, setRemovalReason] = useState('');
  // Holds the log of all sign-ups, removals, and roster resets
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  // Controls the visibility of the admin login popover
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  // Controls the visibility of the reset roster confirmation dialog
  const [isResetDialogOpen, setIsResetDialogOpen] = useState(false);
  // Access the global toast notification function
  const { toast } = useToast();

  // --- ADMIN STATE ---
  // Tracks if the user is currently logged in as an admin
  const [isAdmin, setIsAdmin] = useState(false);
  // Holds the value from the admin password input field
  const [adminPassword, setAdminPassword] = useState('');
  // The master password for admin access
  const [masterPassword, setMasterPassword] = useState('admin123');
  // Holds the state for the editable match details
  const [matchDetails, setMatchDetails] = useState({
    time: 'Sunday, 6:00 AM',
    fees: 10,
    ground: 'Noida',
    groundLink: 'https://maps.app.goo.gl/example',
    captain: 'TBD',
  });
   // Holds the new admin password during a password change
  const [newAdminPassword, setNewAdminPassword] = useState('');
   // Holds the confirmation of the new admin password
  const [confirmNewAdminPassword, setConfirmNewAdminPassword] = useState('');
  // Holds any error message related to password change
  const [passwordChangeMessage, setPasswordChangeMessage] = useState('');


  // --- EVENT HANDLERS ---
  
  /**
   * Handles the submission of the new player sign-up form.
   * Adds a new player to the roster if the name is not empty.
   */
  const handleSignUp = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (newPlayerName.trim()) {
      const newPlayer = { id: Date.now(), name: newPlayerName.trim() };
      setPlayers([...players, newPlayer]);
      setHistory([...history, { type: 'add', playerName: newPlayer.name, timestamp: Date.now() }]);
      setNewPlayerName('');
    }
  };

  /**
   * Handles the final confirmation of removing a player from the roster.
   * Logs the reason if one was provided.
   */
  const handleRemovePlayer = () => {
    if (playerToRemove) {
      setPlayers(players.filter(p => p.id !== playerToRemove.id));
      setHistory([...history, { type: 'remove', playerName: playerToRemove.name, timestamp: Date.now(), reason: removalReason }]);
      setPlayerToRemove(null);
      setRemovalReason('');
    }
  };

  /**
   * Handles the admin action to clear the entire player roster.
   */
  const handleResetRoster = () => {
    setPlayers([]);
    setHistory([...history, { type: 'reset', message: 'Roster cleared by admin.', timestamp: Date.now() }]);
    setIsResetDialogOpen(false);
  };
  
  /**
   * Formats a Unix timestamp into a readable date and time string.
   */
  const formatTimestamp = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleString();
  };

  /**
   * Handles the admin login attempt.
   */
  const handleAdminLogin = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (adminPassword === masterPassword) {
      setIsAdmin(true);
      setAdminPassword('');
      setIsLoginOpen(false); // Close popover on successful login
    } else {
      toast({
        title: "Login Failed",
        description: "Incorrect password. Please try again.",
        variant: "destructive",
      })
    }
  };
  
  /**
   * Logs the admin out.
   */
  const handleAdminLogout = () => {
    setIsAdmin(false);
  }
  
  /**
   * Handles the submission of the admin password change form.
   */
  const handlePasswordChange = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (newAdminPassword.length > 0 && newAdminPassword === confirmNewAdminPassword) {
      setMasterPassword(newAdminPassword);
      setNewAdminPassword('');
      setConfirmNewAdminPassword('');
      setPasswordChangeMessage('');
      toast({
        title: "Password Changed",
        description: "Your admin password has been updated successfully.",
      });
    } else if (newAdminPassword.length === 0) {
      setPasswordChangeMessage('Password cannot be empty.');
    }
    else {
      setPasswordChangeMessage('Passwords do not match.');
    }
  };
  
  /**
   * Shows a confirmation toast when the admin saves match details.
   */
  const handleSaveMatchDetails = () => {
    toast({
      title: 'Match Details Saved',
      description: 'The match details have been updated.',
    });
  };

  // --- JSX RENDER ---
  return (
    <div className="min-h-screen bg-background text-foreground font-body relative">
       {/* Admin Login/Logout Button */}
       <div className="absolute top-4 right-4 z-10">
        {isAdmin ? (
           <Button variant="ghost" size="icon" onClick={handleAdminLogout} className="text-primary hover:text-primary/80">
             <Unlock className="h-6 w-6" />
           </Button>
        ) : (
          <Popover open={isLoginOpen} onOpenChange={setIsLoginOpen}>
            <PopoverTrigger asChild>
              <Button variant="ghost" size="icon" className="text-primary hover:text-primary/80">
                <Lock className="h-6 w-6" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80">
              <div className="grid gap-4">
                <div className="space-y-2">
                  <h4 className="font-medium leading-none">Admin Login</h4>
                  <p className="text-sm text-muted-foreground">
                    Enter the password to manage the match.
                  </p>
                </div>
                <form onSubmit={handleAdminLogin} className="grid gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="adminPassword">Password</Label>
                    <Input
                      id="adminPassword"
                      type="password"
                      value={adminPassword}
                      onChange={(e) => setAdminPassword(e.target.value)}
                    />
                  </div>
                  <Button type="submit">Login</Button>
                </form>
              </div>
            </PopoverContent>
          </Popover>
        )}
      </div>

      <main className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Page Header */}
        <header className="text-center mb-12">
           <div className="flex justify-center items-center gap-4">
            <Image src="/logo.jpg" alt="BigShots11 Logo" width={80} height={80} className="w-16 h-16 sm:w-20 sm:h-20" data-ai-hint="cricket bat ball" />
            <h1 className="font-headline text-4xl sm:text-5xl font-bold text-foreground">
              BigShots<span className="text-destructive">11</span>
            </h1>
          </div>
          <p className="text-muted-foreground mt-2 text-md sm:text-lg">
            Weekly Match Sign-up & Details
          </p>
        </header>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          
          {/* Left Column: Match Details */}
          <div className="lg:col-span-1">
            <Card className="h-full shadow-lg bg-card text-card-foreground">
              <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2 text-2xl">
                  <MapPin className="text-primary" />
                  Match Details
                </CardTitle>
                <CardDescription>
                  Everything you need to know for this week's game.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {/* View for regular users */}
                {!isAdmin ? (
                  <ul className="space-y-4 text-md sm:text-lg">
                    <li className="flex items-center gap-3">
                      <Clock className="w-6 h-6 text-primary" />
                      <div>
                        <p className="font-bold">Time</p>
                        <p className="text-muted-foreground">{matchDetails.time}</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <MapPin className="w-6 h-6 text-primary mt-1" />
                      <div>
                        <p className="font-bold">Ground</p>
                        <p className="text-muted-foreground">{matchDetails.ground}</p>
                        {matchDetails.groundLink && (
                           <a
                            href={matchDetails.groundLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm text-primary hover:underline flex items-center gap-1"
                          >
                            <LinkIcon className="w-4 h-4" />
                            View on Google Maps
                          </a>
                        )}
                      </div>
                    </li>
                    <li className="flex items-center gap-3">
                      <IndianRupee className="w-6 h-6 text-primary" />
                      <div>
                        <p className="font-bold">Fees</p>
                        <p className="text-muted-foreground">
                          <IndianRupee className="inline-block h-4 w-4 mr-1" />
                          {matchDetails.fees} per player
                        </p>
                      </div>
                    </li>
                     <li className="flex items-center gap-3">
                      <Star className="w-6 h-6 text-primary" />
                      <div>
                        <p className="font-bold">Captain</p>
                        <p className="text-muted-foreground">{matchDetails.captain}</p>
                      </div>
                    </li>
                  </ul>
                ) : (
                  // View for admins to edit details
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold">Edit Match Details</h3>
                    <div className="grid gap-2">
                      <Label htmlFor="matchTime">Time</Label>
                      <Input
                        id="matchTime"
                        type="text"
                        value={matchDetails.time}
                        onChange={(e) => setMatchDetails({ ...matchDetails, time: e.target.value })}
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="matchGround">Ground</Label>
                      <Input
                        id="matchGround"
                        type="text"
                        value={matchDetails.ground}
                        onChange={(e) => setMatchDetails({ ...matchDetails, ground: e.target.value })}
                      />
                    </div>
                     <div className="grid gap-2">
                      <Label htmlFor="matchGroundLink">Ground Google Maps Link</Label>
                      <Input
                        id="matchGroundLink"
                        type="text"
                        value={matchDetails.groundLink}
                        onChange={(e) => setMatchDetails({ ...matchDetails, groundLink: e.target.value })}
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="matchFees">Fees</Label>
                      <div className="flex items-center gap-2">
                        <Input
                          id="matchFees"
                          type="number"
                          value={matchDetails.fees}
                          onChange={(e) => setMatchDetails({ ...matchDetails, fees: parseInt(e.target.value) || 0 })}
                          className="w-24"
                        />
                        <span className="text-muted-foreground">per player</span>
                      </div>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="matchCaptain">Captain</Label>
                      <Input
                        id="matchCaptain"
                        type="text"
                        value={matchDetails.captain}
                        onChange={(e) => setMatchDetails({ ...matchDetails, captain: e.target.value })}
                      />
                    </div>
                    <div className="flex gap-2">
                      <Button onClick={handleSaveMatchDetails} className="w-full">Save Match Details</Button>
                    </div>
                    <Separator />
                    <h3 className="text-xl font-bold">Change Admin Password</h3>
                    <form onSubmit={handlePasswordChange} className="grid gap-4">
                      <div className="grid gap-2">
                        <Label htmlFor="newPassword">New Password</Label>
                        <Input
                          id="newPassword"
                          type="password"
                          value={newAdminPassword}
                          onChange={(e) => setNewAdminPassword(e.target.value)}
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="confirmNewPassword">Confirm New Password</Label>
                        <Input
                          id="confirmNewPassword"
                          type="password"
                          value={confirmNewAdminPassword}
                          onChange={(e) => setConfirmNewAdminPassword(e.target.value)}
                        />
                      </div>
                      <Button type="submit">Change Password</Button>
                      {passwordChangeMessage && <p className="text-sm text-destructive">{passwordChangeMessage}</p>}
                    </form>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right Column: Roster and History Tabs */}
          <div className="lg:col-span-2">
             <Card className="h-full shadow-lg">
                <Tabs defaultValue="roster" className="w-full">
                  <CardHeader>
                      <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="roster">
                          <Users className="mr-2 h-5 w-5" />
                          Player Roster
                        </TabsTrigger>
                        <TabsTrigger value="history">
                          <History className="mr-2 h-5 w-5" />
                          History
                        </TabsTrigger>
                      </TabsList>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-6">
                      {/* Roster Tab Content */}
                      <TabsContent value="roster" className="space-y-6">
                        <div>
                          <CardTitle className="font-headline flex items-center gap-2 text-2xl">
                              <Users className="text-primary" />
                              Player Roster
                          </CardTitle>
                          <CardDescription>
                            Sign up for the match below. {11 - players.length > 0 ? `${11-players.length} spots left!` : 'Team is full!'}
                          </CardDescription>
                        </div>

                        {/* Sign-up Form */}
                        <form onSubmit={handleSignUp} className="flex flex-col sm:flex-row items-stretch sm:items-end gap-2">
                          <div className="w-full">
                            <Label htmlFor="playerName" className="sr-only">Player Name</Label>
                            <Input
                              id="playerName"
                              type="text"
                              placeholder="Enter your name to sign up"
                              value={newPlayerName}
                              onChange={(e) => setNewPlayerName(e.target.value)}
                            />
                          </div>
                          <Button type="submit" className="w-full sm:w-auto">
                            <UserPlus className="mr-2 h-5 w-5" />
                            Sign Up
                          </Button>
                        </form>
                        
                        {/* Admin-only Reset Roster Button */}
                        {isAdmin && (
                          <div className="flex justify-end">
                            <Button variant="destructive" onClick={() => setIsResetDialogOpen(true)}>
                              <RefreshCw className="mr-2 h-4 w-4" />
                              Reset Roster
                            </Button>
                          </div>
                        )}
                        
                        {/* Player List */}
                        {players.length > 0 ? (
                          <ul className="space-y-3">
                            {players.map((player, index) => (
                              <li
                                key={player.id}
                                className="flex items-center justify-between bg-card-foreground/5 p-3 rounded-lg shadow"
                              >
                                <div className="flex items-center gap-3">
                                  <span className="font-bold text-primary">{index + 1}.</span>
                                  <p className="text-lg font-medium text-foreground">{player.name}</p>
                                </div>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="text-muted-foreground hover:text-destructive"
                                  onClick={() => setPlayerToRemove(player)}
                                  aria-label={`Remove ${player.name}`}
                                >
                                  <UserX className="h-5 w-5" />
                                </Button>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          // Message when no players are signed up
                          <div className="text-center text-muted-foreground py-10">
                            <p>No players have signed up yet.</p>
                            <p>Be the first to join!</p>
                          </div>
                        )}
                      </TabsContent>
                      
                      {/* History Tab Content */}
                      <TabsContent value="history">
                        <div>
                           <CardTitle className="font-headline flex items-center gap-2 text-2xl pb-2">
                              <History className="text-primary" />
                              History
                          </CardTitle>
                          {history.length > 0 ? (
                            <ul className="space-y-3">
                              {history.sort((a,b) => b.timestamp - a.timestamp).map((entry, index) => (
                                <li key={index} className="bg-card-foreground/5 p-3 rounded-lg shadow text-foreground text-sm">
                                  <p>
                                    <span className="font-bold">{formatTimestamp(entry.timestamp)}:</span>
                                    {entry.type === 'add' && ` ${entry.playerName} signed up.`}
                                    {entry.type === 'remove' && ` ${entry.playerName} removed their name.${entry.reason ? ` Reason: ${entry.reason}` : ''}`}
                                    {entry.type === 'reset' && ` ${entry.message}`}
                                  </p>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            // Message when there is no history
                            <div className="text-center text-muted-foreground py-10">
                              <p>No history yet.</p>
                            </div>
                          )}
                        </div>
                      </TabsContent>
                  </CardContent>
                </Tabs>
              </Card>
          </div>
        </div>
        
        {/* Dialog for confirming player removal */}
        <AlertDialog open={!!playerToRemove} onOpenChange={(open) => !open && setPlayerToRemove(null)}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle className="font-headline">Are you sure you want to remove {playerToRemove?.name}?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. You will have to sign up again if you change your mind.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <div className="grid w-full gap-1.5 py-2">
              <Label htmlFor="reason">Reason (Optional)</Label>
              <Textarea
                id="reason"
                placeholder="Let the captain know why you're backing out."
                value={removalReason}
                onChange={(e) => setRemovalReason(e.target.value)}
              />
            </div>
            <AlertDialogFooter>
              <AlertDialogCancel onClick={() => setRemovalReason('')}>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleRemovePlayer} className="bg-destructive hover:bg-destructive/90">
                Confirm Removal
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        {/* Dialog for confirming roster reset */}
        <AlertDialog open={isResetDialogOpen} onOpenChange={setIsResetDialogOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle className="font-headline">Are you sure you want to reset the roster?</AlertDialogTitle>
              <AlertDialogDescription>
                This will remove all players from the list. This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleResetRoster} className="bg-destructive hover:bg-destructive/90">
                Confirm Reset
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

      </main>
      <footer className="fixed bottom-4 right-4 text-sm text-muted-foreground/50">
        Created by Shivam Tripathi
      </footer>
    </div>
  );
}
