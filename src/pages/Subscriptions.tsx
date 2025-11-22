import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  Check, 
  CreditCard, 
  Calendar,
  AlertCircle,
  Sparkles
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import {
  Subscription,
  fetchUserSubscriptions,
  fetchAvailableSubscriptions,
  cancelSubscription,
} from "@/data/userVideoData";
import { toast } from "sonner";
import { format } from "date-fns";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

const Subscriptions = () => {
  const [userSubs, setUserSubs] = useState<Subscription[]>([]);
  const [availablePlans, setAvailablePlans] = useState<Subscription[]>([]);
  const [loading, setLoading] = useState(true);
  const [cancelingId, setCancelingId] = useState<string | null>(null);
  const [showCancelDialog, setShowCancelDialog] = useState(false);
  const [selectedSubToCancel, setSelectedSubToCancel] = useState<Subscription | null>(null);

  useEffect(() => {
    const loadSubscriptions = async () => {
      try {
        const [userSubscriptions, availableSubscriptions] = await Promise.all([
          fetchUserSubscriptions(),
          fetchAvailableSubscriptions(),
        ]);
        setUserSubs(userSubscriptions);
        setAvailablePlans(availableSubscriptions);
      } catch (error) {
        console.error("Error fetching subscriptions:", error);
      } finally {
        setLoading(false);
      }
    };

    loadSubscriptions();
  }, []);

  const handleCancelClick = (sub: Subscription) => {
    setSelectedSubToCancel(sub);
    setShowCancelDialog(true);
  };

  const handleCancelConfirm = async () => {
    if (!selectedSubToCancel) return;

    setCancelingId(selectedSubToCancel.id);
    try {
      await cancelSubscription(selectedSubToCancel.id);
      setUserSubs(
        userSubs.map((sub) =>
          sub.id === selectedSubToCancel.id
            ? { ...sub, status: 'canceled', autoRenew: false }
            : sub
        )
      );
      toast.success("Subscription canceled successfully");
    } catch (error) {
      console.error("Error canceling subscription:", error);
      toast.error("Failed to cancel subscription");
    } finally {
      setCancelingId(null);
      setShowCancelDialog(false);
      setSelectedSubToCancel(null);
    }
  };

  const handleSubscribe = (plan: Subscription) => {
    toast.info("Payment integration coming soon!");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container py-8 space-y-12">
        {/* Current Subscriptions */}
        <section className="space-y-6">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold">Subscriptions</h1>
            <p className="text-muted-foreground">
              Manage your subscription plans and billing
            </p>
          </div>

          {loading ? (
            <div className="grid gap-6 lg:grid-cols-2">
              {[1, 2].map((i) => (
                <Card key={i} className="p-6 border-none shadow-lg">
                  <Skeleton className="h-8 w-1/3 mb-4" />
                  <Skeleton className="h-4 w-2/3 mb-6" />
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-3/4" />
                  </div>
                </Card>
              ))}
            </div>
          ) : userSubs.length === 0 ? (
            <Card className="p-8 text-center border-none shadow-lg">
              <CreditCard className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">No active subscriptions</h3>
              <p className="text-muted-foreground">
                Choose a plan below to get started with unlimited yoga classes
              </p>
            </Card>
          ) : (
            <div className="grid gap-6 lg:grid-cols-2">
              {userSubs.map((sub) => (
                <Card
                  key={sub.id}
                  className="relative overflow-hidden border-none shadow-lg"
                >
                  {sub.status === 'active' && (
                    <div className="absolute top-0 right-0 bg-gradient-to-l from-primary to-primary-dark text-white px-6 py-2 rounded-bl-lg">
                      <div className="flex items-center gap-1">
                        <Sparkles className="h-4 w-4" />
                        <span className="text-sm font-semibold">Active</span>
                      </div>
                    </div>
                  )}

                  <div className="p-6 space-y-6">
                    <div className="space-y-2">
                      <h3 className="text-2xl font-bold">{sub.name}</h3>
                      <p className="text-muted-foreground">{sub.description}</p>
                    </div>

                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-bold">
                        ${sub.price}
                      </span>
                      <span className="text-muted-foreground">
                        / {sub.interval}
                      </span>
                    </div>

                    <div className="space-y-3">
                      {sub.features.map((feature, index) => (
                        <div key={index} className="flex items-start gap-3">
                          <Check className="h-5 w-5 text-wellness-green flex-shrink-0 mt-0.5" />
                          <span className="text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-4 border-t space-y-3">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        <span>
                          Started {format(new Date(sub.startDate), 'MMM d, yyyy')}
                        </span>
                      </div>

                      {sub.autoRenew && (
                        <Badge variant="secondary" className="text-xs">
                          Auto-renewal enabled
                        </Badge>
                      )}

                      {sub.status === 'canceled' && (
                        <div className="flex items-start gap-2 text-sm text-destructive">
                          <AlertCircle className="h-4 w-4 flex-shrink-0 mt-0.5" />
                          <span>
                            Subscription canceled. Access until{' '}
                            {sub.endDate && format(new Date(sub.endDate), 'MMM d, yyyy')}
                          </span>
                        </div>
                      )}
                    </div>

                    {sub.status === 'active' && (
                      <Button
                        variant="outline"
                        className="w-full"
                        onClick={() => handleCancelClick(sub)}
                        disabled={cancelingId === sub.id}
                      >
                        {cancelingId === sub.id ? "Canceling..." : "Cancel Subscription"}
                      </Button>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          )}
        </section>

        {/* Available Plans */}
        <section className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold">Available Plans</h2>
            <p className="text-muted-foreground">
              Choose the perfect plan for your yoga journey
            </p>
          </div>

          {loading ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {[1, 2, 3, 4].map((i) => (
                <Card key={i} className="p-6 border-none shadow-lg">
                  <Skeleton className="h-6 w-2/3 mb-2" />
                  <Skeleton className="h-10 w-1/2 mb-4" />
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-3/4" />
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {availablePlans.map((plan) => {
                const isCurrentPlan = userSubs.some(
                  (sub) => sub.name === plan.name && sub.status === 'active'
                );

                return (
                  <Card
                    key={plan.id}
                    className={`relative overflow-hidden border-none shadow-lg hover:shadow-xl transition-all duration-300 ${
                      plan.name === 'Premium Plan' ? 'ring-2 ring-primary' : ''
                    }`}
                  >
                    {plan.name === 'Premium Plan' && (
                      <div className="absolute top-0 right-0 bg-gradient-to-l from-primary to-primary-dark text-white px-4 py-1 rounded-bl-lg">
                        <span className="text-xs font-semibold">Popular</span>
                      </div>
                    )}

                    <div className="p-6 space-y-6">
                      <div className="space-y-2">
                        <h3 className="text-xl font-bold">{plan.name}</h3>
                        <p className="text-sm text-muted-foreground min-h-[40px]">
                          {plan.description}
                        </p>
                      </div>

                      <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-bold">
                          ${plan.price}
                        </span>
                        <span className="text-muted-foreground text-sm">
                          / {plan.interval}
                        </span>
                      </div>

                      <div className="space-y-2">
                        {plan.features.map((feature, index) => (
                          <div key={index} className="flex items-start gap-2">
                            <Check className="h-4 w-4 text-wellness-green flex-shrink-0 mt-1" />
                            <span className="text-sm">{feature}</span>
                          </div>
                        ))}
                      </div>

                      <Button
                        className="w-full"
                        variant={isCurrentPlan ? "secondary" : "default"}
                        onClick={() => handleSubscribe(plan)}
                        disabled={isCurrentPlan}
                      >
                        {isCurrentPlan ? "Current Plan" : "Subscribe"}
                      </Button>
                    </div>
                  </Card>
                );
              })}
            </div>
          )}
        </section>
      </main>

      {/* Cancel Confirmation Dialog */}
      <AlertDialog open={showCancelDialog} onOpenChange={setShowCancelDialog}>
        <AlertDialogContent className="bg-card">
          <AlertDialogHeader>
            <AlertDialogTitle>Cancel Subscription?</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to cancel your {selectedSubToCancel?.name}? You'll still have
              access until the end of your current billing period.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep Subscription</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleCancelConfirm}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Cancel Subscription
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default Subscriptions;
