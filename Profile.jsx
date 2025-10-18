// src/components/Profile.jsx
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import './Profile.css';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const Profile = () => {
  const navigate = useNavigate();
  const previewRef = useRef(null); // Reference to the preview div for PDF capture
  const [profile, setProfile] = useState(() => {
    const savedProfile = localStorage.getItem('profile');
    return savedProfile
      ? JSON.parse(savedProfile)
      : {
          photo: null,
          fullName: 'John Doe',
          jobTitle: 'Software Engineer',
          email: 'john@example.com',
          phone: '+1 234 567 890',
          address: 'Lisbon, Portugal',
          summary: 'Experienced software engineer with a focus on web applications and UX-driven development.',
          skills: ['JavaScript', 'HTML', 'CSS', 'React', 'Node.js'],
          languages: ['English (C1)', 'French (B2)'],
          experiences: [{ role: 'Senior Software Engineer', org: 'Acme Ltd', from: '2020', to: 'Present', desc: '' }],
          education: [{ degree: 'BSc Computer Science', institution: '', from: '2015', to: '2019', details: '' }],
          projects: [{ title: 'Portfolio website', desc: '' }],
        };
  });
  const [previewPhoto, setPreviewPhoto] = useState(null);
  const [newSkill, setNewSkill] = useState('');
  const [newLang, setNewLang] = useState('');
  const [newExp, setNewExp] = useState({ role: '', org: '', from: '', to: '', desc: '' });
  const [newEdu, setNewEdu] = useState({ degree: '', institution: '', from: '', to: '', details: '' });
  const [newProj, setNewProj] = useState({ title: '', desc: '' });

  useEffect(() => {
    localStorage.setItem('profile', JSON.stringify(profile));
  }, [profile]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfile((prev) => ({ ...prev, photo: file }));
      setPreviewPhoto(URL.createObjectURL(file));
    }
  };

  const addSkill = () => {
    if (newSkill && !profile.skills.includes(newSkill)) {
      setProfile((prev) => ({ ...prev, skills: [...prev.skills, newSkill] }));
      setNewSkill('');
    }
  };

  const removeSkill = (skill) => {
    setProfile((prev) => ({ ...prev, skills: prev.skills.filter((s) => s !== skill) }));
  };

  const addLang = () => {
    if (newLang && !profile.languages.includes(newLang)) {
      setProfile((prev) => ({ ...prev, languages: [...prev.languages, newLang] }));
      setNewLang('');
    }
  };

  const removeLang = (lang) => {
    setProfile((prev) => ({ ...prev, languages: prev.languages.filter((l) => l !== lang) }));
  };

  const addExperience = () => {
    if (newExp.role && newExp.org && newExp.from && newExp.to) {
      setProfile((prev) => ({ ...prev, experiences: [...prev.experiences, newExp] }));
      setNewExp({ role: '', org: '', from: '', to: '', desc: '' });
    }
  };

  const removeExperience = (index) => {
    setProfile((prev) => ({
      ...prev,
      experiences: prev.experiences.filter((_, i) => i !== index),
    }));
  };

  const addEducation = () => {
    if (newEdu.degree && newEdu.from && newEdu.to) {
      setProfile((prev) => ({ ...prev, education: [...prev.education, newEdu] }));
      setNewEdu({ degree: '', institution: '', from: '', to: '', details: '' });
    }
  };

  const removeEducation = (index) => {
    setProfile((prev) => ({
      ...prev,
      education: prev.education.filter((_, i) => i !== index),
    }));
  };

  const addProject = () => {
    if (newProj.title) {
      setProfile((prev) => ({ ...prev, projects: [...prev.projects, newProj] }));
      setNewProj({ title: '', desc: '' });
    }
  };

  const removeProject = (index) => {
    setProfile((prev) => ({
      ...prev,
      projects: prev.projects.filter((_, i) => i !== index),
    }));
  };

  const handleSetProfile = () => {
    alert('Profile updated successfully!');
  };

  const handleDownloadPDF = async () => {
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    const previewElement = previewRef.current;
    const canvas = await html2canvas(previewElement, { scale: 2, useCORS: true });
    const imgData = canvas.toDataURL('image/png');
    const imgWidth = 210; // A4 width in mm
    const pageHeight = 297; // A4 height in mm
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    let heightLeft = imgHeight;
    let position = 0;

    doc.addImage(imgData, 'PNG', 10, 10, imgWidth - 20, imgHeight); // Add margins
    heightLeft -= pageHeight - 20;

    while (heightLeft > 0) {
      position += (pageHeight - 20) / 2.8346; // Convert to pixels (72 DPI)
      doc.addPage();
      doc.addImage(imgData, 'PNG', 10, - (heightLeft > pageHeight - 20 ? 10 : (pageHeight - 20) - heightLeft), imgWidth - 20, imgHeight);
      heightLeft -= pageHeight - 20;
    }

    doc.save('profile.pdf');
  };

  return (
    <div className="profile-container">
      <Header />
      <div className="profile-content">
        <div className="profile-form-wrapper">
          <form className="profile-form">
            <div className="form-group">
              <label>Profile Photo</label>
              <input type="file" accept="image/*" onChange={handlePhotoChange} />
              <span>{profile.photo ? profile.photo.name : 'No file chosen'}</span>
            </div>
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" name="fullName" value={profile.fullName} onChange={handleInputChange} />
            </div>
            <div className="form-group">
              <label>Job Title / Role</label>
              <input type="text" name="jobTitle" value={profile.jobTitle} onChange={handleInputChange} />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" name="email" value={profile.email} onChange={handleInputChange} />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input type="text" name="phone" value={profile.phone} onChange={handleInputChange} />
            </div>
            <div className="form-group">
              <label>Address</label>
              <input type="text" name="address" value={profile.address} onChange={handleInputChange} />
            </div>
            <div className="form-group">
              <label>Personal Profile (Summary)</label>
              <textarea name="summary" value={profile.summary} onChange={handleInputChange}></textarea>
            </div>
            <div className="form-group">
              <label>Skills</label>
              <input type="text" value={newSkill} onChange={(e) => setNewSkill(e.target.value)} />
              <button type="button" onClick={addSkill}>Add</button>
              <ul>
                {profile.skills.map((skill, index) => (
                  <li key={index}>
                    {skill} <button type="button" onClick={() => removeSkill(skill)}>Remove</button>
                  </li>
                ))}
              </ul>
            </div>
            <div className="form-group">
              <label>Languages</label>
              <input type="text" value={newLang} onChange={(e) => setNewLang(e.target.value)} />
              <button type="button" onClick={addLang}>Add</button>
              <ul>
                {profile.languages.map((lang, index) => (
                  <li key={index}>
                    {lang} <button type="button" onClick={() => removeLang(lang)}>Remove</button>
                  </li>
                ))}
              </ul>
            </div>
            <div className="form-group">
              <label>Experience — Add One</label>
              <input type="text" placeholder="Role" value={newExp.role} onChange={(e) => setNewExp({ ...newExp, role: e.target.value })} />
              <input type="text" placeholder="Organization" value={newExp.org} onChange={(e) => setNewExp({ ...newExp, org: e.target.value })} />
              <input type="text" placeholder="From" value={newExp.from} onChange={(e) => setNewExp({ ...newExp, from: e.target.value })} />
              <input type="text" placeholder="To" value={newExp.to} onChange={(e) => setNewExp({ ...newExp, to: e.target.value })} />
              <input type="text" placeholder="Short Description" value={newExp.desc} onChange={(e) => setNewExp({ ...newExp, desc: e.target.value })} />
              <button type="button" onClick={addExperience}>Add Experience</button>
              <button type="button" onClick={() => setNewExp({ role: '', org: '', from: '', to: '', desc: '' })}>Clear</button>
              <ul>
                {profile.experiences.map((exp, index) => (
                  <li key={index}>
                    {exp.from}–{exp.to} · {exp.role} <button type="button" onClick={() => removeExperience(index)}>Remove</button>
                  </li>
                ))}
              </ul>
            </div>
            <div className="form-group">
              <label>Education — Add One</label>
              <input type="text" placeholder="Degree" value={newEdu.degree} onChange={(e) => setNewEdu({ ...newEdu, degree: e.target.value })} />
              <input type="text" placeholder="Institution" value={newEdu.institution} onChange={(e) => setNewEdu({ ...newEdu, institution: e.target.value })} />
              <input type="text" placeholder="From" value={newEdu.from} onChange={(e) => setNewEdu({ ...newEdu, from: e.target.value })} />
              <input type="text" placeholder="To" value={newEdu.to} onChange={(e) => setNewEdu({ ...newEdu, to: e.target.value })} />
              <input type="text" placeholder="Optional Details" value={newEdu.details} onChange={(e) => setNewEdu({ ...newEdu, details: e.target.value })} />
              <button type="button" onClick={addEducation}>Add Education</button>
              <button type="button" onClick={() => setNewEdu({ degree: '', institution: '', from: '', to: '', details: '' })}>Clear</button>
              <ul>
                {profile.education.map((edu, index) => (
                  <li key={index}>
                    {edu.from}–{edu.to} · {edu.degree} <button type="button" onClick={() => removeEducation(index)}>Remove</button>
                  </li>
                ))}
              </ul>
            </div>
            <div className="form-group">
              <label>Projects</label>
              <input type="text" placeholder="Project Title" value={newProj.title} onChange={(e) => setNewProj({ ...newProj, title: e.target.value })} />
              <input type="text" placeholder="Brief Description" value={newProj.desc} onChange={(e) => setNewProj({ ...newProj, desc: e.target.value })} />
              <button type="button" onClick={addProject}>Add Project</button>
              <ul>
                {profile.projects.map((proj, index) => (
                  <li key={index}>
                    {proj.title} <button type="button" onClick={() => removeProject(index)}>Remove</button>
                  </li>
                ))}
              </ul>
            </div>
            <div className="form-actions">
              <button type="button" onClick={handleSetProfile}>Set Profile</button>
              <button type="button" onClick={handleDownloadPDF}>Download</button>
            </div>
          </form>
        </div>
        <div className="profile-preview" ref={previewRef}>
          <div className="resume-header">
            <div className="resume-photo">
              {previewPhoto && <img src={previewPhoto} alt="Profile" className="preview-photo" />}
            </div>
            <div className="resume-title">
              <h1>{profile.fullName}</h1>
              <h2>{profile.jobTitle}</h2>
            </div>
          </div>
          <div className="resume-body">
            <section className="resume-section">
              <h3>Contact</h3>
              <p><strong>Email:</strong> {profile.email}</p>
              <p><strong>Phone:</strong> {profile.phone}</p>
              <p><strong>Address:</strong> {profile.address}</p>
            </section>
            <section className="resume-section">
              <h3>Summary</h3>
              <p>{profile.summary}</p>
            </section>
            <section className="resume-section">
              <h3>Skills</h3>
              <ul>
                {profile.skills.map((skill, index) => (
                  <li key={index}>{skill}</li>
                ))}
              </ul>
            </section>
            <section className="resume-section">
              <h3>Languages</h3>
              <ul>
                {profile.languages.map((lang, index) => (
                  <li key={index}>{lang}</li>
                ))}
              </ul>
            </section>
            <section className="resume-section">
              <h3>Experience</h3>
              <ul>
                {profile.experiences.map((exp, index) => (
                  <li key={index}>
                    <strong>{exp.from} – {exp.to}</strong> · {exp.role} at {exp.org} {exp.desc && `- ${exp.desc}`}
                  </li>
                ))}
              </ul>
            </section>
            <section className="resume-section">
              <h3>Education</h3>
              <ul>
                {profile.education.map((edu, index) => (
                  <li key={index}>
                    <strong>{edu.from} – {edu.to}</strong> · {edu.degree} at {edu.institution} {edu.details && `- ${edu.details}`}
                  </li>
                ))}
              </ul>
            </section>
            <section className="resume-section">
              <h3>Projects</h3>
              <ul>
                {profile.projects.map((proj, index) => (
                  <li key={index}>{proj.title} {proj.desc && `- ${proj.desc}`}</li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Profile;