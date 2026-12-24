
import useAuth from "../hooks/useAuth";

function Profile() {
    const { user } = useAuth();

    const initials = (user?.name || "User")
        .split(" ")
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

    return (
        <div className="profile-page">

            <div className="profile-header">
                <span className="section-eyebrow">ACCOUNT SETTINGS</span>
                <h1>My Profile</h1>
                <p>View your personal account information.</p>
            </div>

            <section className="profile-card">

                <div className="profile-banner" />

                <div className="profile-main">

                    <div className="profile-avatar">
                        {initials}
                    </div>

                    <div className="profile-identity">
                        <h2>{user?.name || "User"}</h2>
                        <p>{user?.email || "Email not available"}</p>
                        <span className="profile-badge">
                            Active Account
                        </span>
                    </div>

                </div>

                <div className="profile-divider" />

                <div className="profile-details-heading">
                    <h3>Personal Information</h3>
                    <p>Your registered account details.</p>
                </div>

                <div className="profile-details-grid">

                    <div className="profile-detail-item">
                        <span>FULL NAME</span>
                        <strong>{user?.name || "Not available"}</strong>
                    </div>

                    <div className="profile-detail-item">
                        <span>EMAIL ADDRESS</span>
                        <strong>{user?.email || "Not available"}</strong>
                    </div>

                    <div className="profile-detail-item">
                        <span>ACCOUNT STATUS</span>
                        <strong className="profile-active">
                            Active
                        </strong>
                    </div>

                    <div className="profile-detail-item">
                        <span>ACCOUNT TYPE</span>
                        <strong>Personal</strong>
                    </div>

                </div>

            </section>

            <div className="profile-note">
                <span>ⓘ</span>
                Your profile information is retrieved from your SpendWise account.
            </div>

        </div>
    );
}

export default Profile;
