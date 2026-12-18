import { User, Mail, Phone, Calendar, Clock, UserCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { useUser } from "../context/UserContext";

function Profile() {
  const { currentUser } = useUser();

  if (!currentUser) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center">
        <UserCircle size={64} className="mx-auto mb-4 text-gray-400" />

        <h2 className="text-2xl font-bold text-gray-900">
          No Customer Selected
        </h2>

        <p className="mt-2 text-gray-600">
          Please select a customer during checkout to view their profile.
        </p>

        <Link
          to="/products"
          className="mt-6 inline-block rounded-lg bg-orange-400 px-6 py-3 font-semibold text-gray-900 hover:bg-orange-500"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  const profileDetails = [
    {
      label: "Full Name",
      value: `${currentUser.firstName} ${currentUser.lastName}`,
      icon: User,
    },
    {
      label: "Email Address",
      value: currentUser.email,
      icon: Mail,
    },
    {
      label: "Phone Number",
      value: currentUser.phoneNumber,
      icon: Phone,
    },
    {
      label: "Account Created",
      value: formatDate(currentUser.createdOn),
      icon: Calendar,
    },
    {
      label: "Last Updated",
      value: formatDate(currentUser.lastUpdatedOn),
      icon: Clock,
    },
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">My Profile</h1>
        <p className="mt-2 text-gray-600">View your account information.</p>
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="flex items-center gap-5 bg-slate-900 px-6 py-8 text-white">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-orange-400 text-slate-900">
            <UserCircle size={52} />
          </div>

          <div>
            <h2 className="text-2xl font-bold">
              {currentUser.firstName} {currentUser.lastName}
            </h2>
            <p className="mt-1 text-sm text-gray-300">
              Customer ID: #{currentUser.userId}
            </p>
          </div>
        </div>

        <div className="space-y-6 p-6">
          <h3 className="text-lg font-semibold text-gray-900">
            Personal Information
          </h3>

          <div className="grid gap-6 sm:grid-cols-2">
            {profileDetails.map((detail) => {
              const Icon = detail.icon;

              return (
                <div key={detail.label} className="flex items-start gap-3">
                  <div className="rounded-lg bg-orange-100 p-3">
                    <Icon size={20} className="text-orange-600" />
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm text-gray-500">{detail.label}</p>
                    <p className="mt-1 break-words font-medium text-gray-900">
                      {detail.value || "Not available"}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
