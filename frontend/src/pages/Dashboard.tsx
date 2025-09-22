import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Wallet, TrendingUp, CreditCard, Calendar, IndianRupee, Users } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();

  // Mock data - in real app, this would come from API
  const bankBalance = 12000;
  const savingsSchemes = [
    {
      id: 1,
      title: "Monthly Savings Plan",
      description: "Save ₹500 every month for community development",
      benefits: "10% annual interest",
      status: "active"
    },
    {
      id: 2,
      title: "Emergency Fund",
      description: "Build an emergency fund for group members",
      benefits: "Quick access to funds in emergencies",
      status: "active"
    },
    {
      id: 3,
      title: "Skill Development Fund",
      description: "Contribute to skill training and workshops",
      benefits: "Access to professional training programs",
      status: "pending"
    }
  ];

  const paymentHistory = [
    {
      id: 1,
      date: "2024-01-15",
      amount: 500,
      description: "Monthly Savings Contribution",
      type: "credit"
    },
    {
      id: 2,
      date: "2024-01-10",
      amount: 200,
      description: "Emergency Fund Withdrawal",
      type: "debit"
    },
    {
      id: 3,
      date: "2024-01-05",
      amount: 300,
      description: "Skill Development Contribution",
      type: "credit"
    },
    {
      id: 4,
      date: "2023-12-20",
      amount: 500,
      description: "Monthly Savings Contribution",
      type: "credit"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-trust">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-prosperity">Welcome back, {user?.name}!</h1>
          <p className="text-muted-foreground mt-2">Here's your savings group dashboard</p>
        </div>

        {/* Balance Card */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="md:col-span-1 shadow-prosperity border-0 bg-gradient-prosperity">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-prosperity-foreground">
                Total Balance
              </CardTitle>
              <Wallet className="h-4 w-4 text-prosperity-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-prosperity-foreground flex items-center">
                <IndianRupee className="h-6 w-6 mr-1" />
                {bankBalance.toLocaleString('en-IN')}
              </div>
              <p className="text-xs text-prosperity-foreground/80 mt-1">
                +20.1% from last month
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-soft border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Schemes</CardTitle>
              <TrendingUp className="h-4 w-4 text-prosperity" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-prosperity">
                {savingsSchemes.filter(scheme => scheme.status === 'active').length}
              </div>
              <p className="text-xs text-muted-foreground">
                {savingsSchemes.length} total schemes
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-soft border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Group Members</CardTitle>
              <Users className="h-4 w-4 text-prosperity" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-prosperity">12</div>
              <p className="text-xs text-muted-foreground">
                Active participants
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Savings Schemes */}
          <Card className="shadow-soft border-0">
            <CardHeader>
              <CardTitle className="text-prosperity flex items-center">
                <TrendingUp className="h-5 w-5 mr-2" />
                Your Savings Schemes
              </CardTitle>
              <CardDescription>
                Active and pending savings activities
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {savingsSchemes.map((scheme) => (
                  <div key={scheme.id} className="border border-border rounded-lg p-4">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold text-prosperity">{scheme.title}</h3>
                      <Badge 
                        variant={scheme.status === 'active' ? 'default' : 'secondary'}
                        className={scheme.status === 'active' ? 'bg-success text-success-foreground' : ''}
                      >
                        {scheme.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{scheme.description}</p>
                    <p className="text-sm font-medium text-prosperity-light">{scheme.benefits}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Payment History */}
          <Card className="shadow-soft border-0">
            <CardHeader>
              <CardTitle className="text-prosperity flex items-center">
                <CreditCard className="h-5 w-5 mr-2" />
                Payment History
              </CardTitle>
              <CardDescription>
                Recent transactions and contributions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {paymentHistory.map((payment) => (
                  <div key={payment.id} className="flex items-center justify-between p-3 border border-border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-full ${
                        payment.type === 'credit' 
                          ? 'bg-success/10 text-success' 
                          : 'bg-destructive/10 text-destructive'
                      }`}>
                        {payment.type === 'credit' ? (
                          <TrendingUp className="h-4 w-4" />
                        ) : (
                          <TrendingUp className="h-4 w-4 rotate-180" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-sm">{payment.description}</p>
                        <p className="text-xs text-muted-foreground flex items-center">
                          <Calendar className="h-3 w-3 mr-1" />
                          {new Date(payment.date).toLocaleDateString('en-IN')}
                        </p>
                      </div>
                    </div>
                    <div className={`font-semibold flex items-center ${
                      payment.type === 'credit' ? 'text-success' : 'text-destructive'
                    }`}>
                      {payment.type === 'credit' ? '+' : '-'}
                      <IndianRupee className="h-4 w-4" />
                      {payment.amount.toLocaleString('en-IN')}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;