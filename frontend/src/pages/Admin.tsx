import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Plus, IndianRupee, Users, Settings, TrendingUp } from 'lucide-react';

const Admin = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  
  const [newScheme, setNewScheme] = useState({
    title: '',
    description: '',
    benefits: ''
  });
  
  const [balanceUpdate, setBalanceUpdate] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleAddScheme = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newScheme.title || !newScheme.description || !newScheme.benefits) {
      toast({
        title: "Error",
        description: "Please fill in all fields",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    
    try {
      // Mock API call - in real app, this would be an actual API request
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast({
        title: "Scheme added successfully!",
        description: `${newScheme.title} has been added to the savings schemes.`,
      });
      
      setNewScheme({ title: '', description: '', benefits: '' });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to add scheme. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateBalance = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!balanceUpdate || isNaN(Number(balanceUpdate))) {
      toast({
        title: "Error",
        description: "Please enter a valid amount",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    
    try {
      // Mock API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast({
        title: "Balance updated successfully!",
        description: `Bank balance updated by ₹${Number(balanceUpdate).toLocaleString('en-IN')}.`,
      });
      
      setBalanceUpdate('');
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update balance. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (user?.role !== 'admin') {
    return (
      <div className="min-h-screen bg-gradient-trust flex items-center justify-center">
        <Card className="shadow-prosperity">
          <CardContent className="pt-6">
            <p className="text-center text-destructive">Access denied. Admin privileges required.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-trust">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-prosperity flex items-center">
            <Settings className="h-8 w-8 mr-3" />
            Admin Panel
          </h1>
          <p className="text-muted-foreground mt-2">Manage schemes, balances, and group members</p>
        </div>

        {/* Admin Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="shadow-soft border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Members</CardTitle>
              <Users className="h-4 w-4 text-prosperity" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-prosperity">100+</div>
              <p className="text-xs text-muted-foreground">Active group members</p>
            </CardContent>
          </Card>

          <Card className="shadow-soft border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Schemes</CardTitle>
              <TrendingUp className="h-4 w-4 text-prosperity" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-prosperity">5</div>
              <p className="text-xs text-muted-foreground">Currently running</p>
            </CardContent>
          </Card>

          <Card className="shadow-soft border-0 bg-gradient-prosperity">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-prosperity-foreground">
                Group Balance
              </CardTitle>
              <IndianRupee className="h-4 w-4 text-prosperity-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-prosperity-foreground">
                ₹2,40,000
              </div>
              <p className="text-xs text-prosperity-foreground/80">Total group funds</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Add New Scheme */}
          <Card className="shadow-soft border-0">
            <CardHeader>
              <CardTitle className="text-prosperity flex items-center">
                <Plus className="h-5 w-5 mr-2" />
                Add New Savings Scheme
              </CardTitle>
              <CardDescription>
                Create a new savings scheme or activity for the group
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleAddScheme} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="schemeTitle" className="text-prosperity-light font-medium">
                    Scheme Title
                  </Label>
                  <Input
                    id="schemeTitle"
                    placeholder="e.g., Festival Savings Fund"
                    value={newScheme.title}
                    onChange={(e) => setNewScheme({ ...newScheme, title: e.target.value })}
                    className="border-prosperity/20 focus:border-prosperity"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="schemeDescription" className="text-prosperity-light font-medium">
                    Description
                  </Label>
                  <Textarea
                    id="schemeDescription"
                    placeholder="Describe the purpose and goals of this scheme"
                    value={newScheme.description}
                    onChange={(e) => setNewScheme({ ...newScheme, description: e.target.value })}
                    className="border-prosperity/20 focus:border-prosperity min-h-[80px]"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="schemeBenefits" className="text-prosperity-light font-medium">
                    Benefits
                  </Label>
                  <Input
                    id="schemeBenefits"
                    placeholder="e.g., 8% annual returns, tax benefits"
                    value={newScheme.benefits}
                    onChange={(e) => setNewScheme({ ...newScheme, benefits: e.target.value })}
                    className="border-prosperity/20 focus:border-prosperity"
                  />
                </div>

                <Button 
                  type="submit" 
                  variant="prosperity" 
                  className="w-full" 
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 border-2 border-prosperity-foreground/30 border-t-prosperity-foreground rounded-full animate-spin" />
                      <span>Adding scheme...</span>
                    </div>
                  ) : (
                    <>
                      <Plus className="w-4 h-4 mr-2" />
                      Add Scheme
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Update Balance */}
          <Card className="shadow-soft border-0">
            <CardHeader>
              <CardTitle className="text-prosperity flex items-center">
                <IndianRupee className="h-5 w-5 mr-2" />
                Update Bank Balance
              </CardTitle>
              <CardDescription>
                Add or subtract amount from the group's bank balance
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleUpdateBalance} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="balanceAmount" className="text-prosperity-light font-medium">
                    Amount (₹)
                  </Label>
                  <div className="relative">
                    <IndianRupee className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="balanceAmount"
                      type="number"
                      placeholder="Enter amount (use negative for withdrawals)"
                      value={balanceUpdate}
                      onChange={(e) => setBalanceUpdate(e.target.value)}
                      className="pl-10 border-prosperity/20 focus:border-prosperity"
                    />
                  </div>
                </div>

                <div className="bg-trust/20 p-4 rounded-lg">
                  <h4 className="font-medium text-prosperity mb-2">Instructions:</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Enter positive amount for deposits/contributions</li>
                    <li>• Enter negative amount for withdrawals/expenses</li>
                    <li>• This will update the total group balance</li>
                  </ul>
                </div>

                <Button 
                  type="submit" 
                  variant="success" 
                  className="w-full" 
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 border-2 border-success-foreground/30 border-t-success-foreground rounded-full animate-spin" />
                      <span>Updating balance...</span>
                    </div>
                  ) : (
                    <>
                      <TrendingUp className="w-4 h-4 mr-2" />
                      Update Balance
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Member Management Section */}
        <Card className="shadow-soft border-0 mt-8">
          <CardHeader>
            <CardTitle className="text-prosperity flex items-center">
              <Users className="h-5 w-5 mr-2" />
              Member Management
            </CardTitle>
            <CardDescription>
              View and manage group members (Feature coming soon)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8 text-muted-foreground">
              <Users className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>Member management features will be available in the next update.</p>
              <p className="text-sm mt-2">This will include adding/removing members, viewing contributions, etc.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Admin;