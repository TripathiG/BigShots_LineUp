"use client";

import { useState, type FormEvent } from 'react';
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
import { Clock, DollarSign, MapPin, UserPlus, UserX, Users } from 'lucide-react';

type Player = {
  id: number;
  name: string;
};

const initialPlayers: Player[] = [
  { id: 1, name: "Rohit Sharma" },
  { id: 2, name: "Virat Kohli" },
  { id: 3, name: "Jasprit Bumrah" },
  { id: 4, name: "Rishabh Pant" },
  { id: 5, name: "Hardik Pandya" },
];

export default function Home() {
  const [players, setPlayers] = useState<Player[]>(initialPlayers);
  const [newPlayerName, setNewPlayerName] = useState('');
  const [playerToRemove, setPlayerToRemove] = useState<Player | null>(null);

  const handleSignUp = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (newPlayerName.trim()) {
      setPlayers([...players, { id: Date.now(), name: newPlayerName.trim() }]);
      setNewPlayerName('');
    }
  };

  const handleRemovePlayer = () => {
    if (playerToRemove) {
      setPlayers(players.filter(p => p.id !== playerToRemove.id));
      setPlayerToRemove(null);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      <main className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <header className="text-center mb-12">
          <h1 className="font-headline text-5xl font-bold text-primary-foreground">
            Cricket<span className="text-primary">Lineup</span>
          </h1>
          <p className="text-muted-foreground mt-2 text-lg">
            Weekly Match Sign-up & Details
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          <div className="lg:col-span-1">
            <Card className="h-full shadow-lg">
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
                <ul className="space-y-4 text-lg">
                  <li className="flex items-center gap-3">
                    <Clock className="w-6 h-6 text-accent" />
                    <div>
                      <p className="font-bold">Time</p>
                      <p className="text-muted-foreground">Saturday, 9:00 AM</p>
                    </div>
                  </li>
                  <li className="flex items-center gap-3">
                    <MapPin className="w-6 h-6 text-accent" />
                    <div>
                      <p className="font-bold">Ground</p>
                      <p className="text-muted-foreground">Central Park, Pitch 2</p>
                    </div>
                  </li>
                  <li className="flex items-center gap-3">
                    <DollarSign className="w-6 h-6 text-accent" />
                     <div>
                      <p className="font-bold">Fees</p>
                      <p className="text-muted-foreground">$10 per player</p>
                    </div>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-2">
            <Card className="h-full shadow-lg">
              <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2 text-2xl">
                  <Users className="text-primary" />
                  Player Roster
                </CardTitle>
                <CardDescription>
                  Sign up for the match below. {11 - players.length > 0 ? `${11-players.length} spots left!` : 'Team is full!'}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-6">
                <form onSubmit={handleSignUp} className="flex items-end gap-2">
                  <div className="w-full">
                    <Label htmlFor="playerName" className="sr-only">Player Name</Label>
                    <Input
                      id="playerName"
                      type="text"
                      placeholder="Enter your name to sign up"
                      value={newPlayerName}
                      onChange={(e) => setNewPlayerName(e.target.value)}
                      className="text-base"
                    />
                  </div>
                  <Button type="submit" className="bg-accent text-accent-foreground hover:bg-accent/90">
                    <UserPlus className="mr-2 h-5 w-5" />
                    Sign Up
                  </Button>
                </form>

                <Separator />
                
                {players.length > 0 ? (
                  <ul className="space-y-3 h-96 overflow-y-auto pr-2">
                    {players.map((player, index) => (
                      <li
                        key={player.id}
                        className="flex items-center justify-between bg-secondary p-3 rounded-lg shadow"
                      >
                        <div className="flex items-center gap-3">
                          <span className="font-bold text-primary">{index + 1}.</span>
                          <p className="text-lg font-medium text-secondary-foreground">{player.name}</p>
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
                  <div className="text-center text-muted-foreground py-10">
                    <p>No players have signed up yet.</p>
                    <p>Be the first to join!</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
        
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
              <Textarea placeholder="Let the captain know why you're backing out." id="reason" />
            </div>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleRemovePlayer} className="bg-destructive hover:bg-destructive/90">
                Confirm Removal
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

      </main>
    </div>
  );
}
