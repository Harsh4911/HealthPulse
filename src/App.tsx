import React, { useState, useEffect } from 'react';
import { HeartPulse, AlertTriangle, Plus, Trash2, UserPlus, Search } from 'lucide-react';

interface Patient {
  id: string;
  name: string;
  age: number;
  heartRate: number;
  bpSystolic: number;
  spo2: number;
  symptoms: string;
  riskLevel: 'Normal' | 'Urgent' | 'Critical';
  recommendedAction: string;
  addedAt: string;
}

export default function App() {
  const [patients, setPatients] = useState<Patient[]>(() => {
    const saved = localStorage.getItem('healthpulse_patients');
    return saved ? JSON.parse(saved) : [];
  });

  const [name, setName] = useState('');
  const [age, setAge] = useState<number | ''>('');
  const [heartRate, setHeartRate] = useState<number | ''>('');
  const [bpSystolic, setBpSystolic] = useState<number | ''>('');
  const [spo2, setSpo2] = useState<number | ''>('');
  const [symptoms, setSymptoms] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    localStorage.setItem('healthpulse_patients', JSON.stringify(patients));
  }, [patients]);

  const handleAddPatient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !heartRate || !spo2) return;

    const hr = Number(heartRate);
    const oxygen = Number(spo2);
    const bp = Number(bpSystolic) || 120;

    let riskLevel: 'Normal' | 'Urgent' | 'Critical' = 'Normal';
    let recommendedAction = 'Standard monitoring & routine follow-up.';

    if (oxygen < 90 || hr > 130 || hr < 45 || bp > 180) {
      riskLevel = 'Critical';
      recommendedAction = 'IMMEDIATE ICU TRIAGE: High risk of hypoxia or cardiovascular distress!';
    } else if (oxygen < 94 || hr > 100 || bp > 140) {
      riskLevel = 'Urgent';
      recommendedAction = 'Priority Physician Evaluation required within 30 minutes.';
    }

    const newPatient: Patient = {
      id: Date.now().toString(),
      name,
      age: Number(age) || 30,
      heartRate: hr,
      bpSystolic: bp,
      spo2: oxygen,
      symptoms: symptoms || 'Routine Checkup',
      riskLevel,
      recommendedAction,
      addedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setPatients([newPatient, ...patients]);
    setName('');
    setAge('');
    setHeartRate('');
    setBpSystolic('');
    setSpo2('');
    setSymptoms('');
  };

  const deletePatient = (id: string) => {
    setPatients(patients.filter((p) => p.id !== id));
  };

  const filteredPatients = patients.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const criticalCount = patients.filter((p) => p.riskLevel === 'Critical').length;

  return (
    <div style={{ backgroundColor: '#090d16', color: '#f8fafc', minHeight: '100vh', padding: '2rem 1rem', fontFamily: 'sans-serif' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem', borderBottom: '1px solid #1e293b', paddingBottom: '1rem' }}>
          <div>
            <h1 style={{ fontSize: '1.875rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#ef4444' }}>
              <HeartPulse color="#ef4444" size={32} /> HealthPulse
            </h1>
            <p style={{ color: '#94a3b8', fontSize: '0.875rem', marginTop: '0.25rem' }}>Automated Patient Triage & Real-Time Vitals Assessment Engine</p>
          </div>
          <div style={{ backgroundColor: criticalCount > 0 ? '#450a0a' : '#0f172a', border: `1px solid ${criticalCount > 0 ? '#dc2626' : '#1e293b'}`, padding: '0.5rem 1rem', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <AlertTriangle color={criticalCount > 0 ? '#ef4444' : '#10b981'} size={20} />
            <span style={{ fontWeight: 'bold', fontSize: '0.875rem', color: criticalCount > 0 ? '#fca5a5' : '#34d399' }}>
              {criticalCount} Critical Cases
            </span>
          </div>
        </div>

        {/* Input Form */}
        <form onSubmit={handleAddPatient} style={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', padding: '1.25rem', borderRadius: '0.75rem', marginBottom: '2rem' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 'bold', color: '#38bdf8', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <UserPlus size={18} /> Register Patient Vitals
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.75rem', marginBottom: '1rem' }}>
            <input
              type="text"
              placeholder="Patient Name *"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              style={{ backgroundColor: '#1e293b', border: '1px solid #334155', color: '#fff', padding: '0.6rem', borderRadius: '0.375rem', outline: 'none' }}
            />
            <input
              type="number"
              placeholder="Age"
              value={age}
              onChange={(e) => setAge(e.target.value ? Number(e.target.value) : '')}
              style={{ backgroundColor: '#1e293b', border: '1px solid #334155', color: '#fff', padding: '0.6rem', borderRadius: '0.375rem', outline: 'none' }}
            />
            <input
              type="number"
              placeholder="Heart Rate (BPM) *"
              value={heartRate}
              onChange={(e) => setHeartRate(e.target.value ? Number(e.target.value) : '')}
              required
              style={{ backgroundColor: '#1e293b', border: '1px solid #334155', color: '#fff', padding: '0.6rem', borderRadius: '0.375rem', outline: 'none' }}
            />
            <input
              type="number"
              placeholder="Systolic BP (mmHg)"
              value={bpSystolic}
              onChange={(e) => setBpSystolic(e.target.value ? Number(e.target.value) : '')}
              style={{ backgroundColor: '#1e293b', border: '1px solid #334155', color: '#fff', padding: '0.6rem', borderRadius: '0.375rem', outline: 'none' }}
            />
            <input
              type="number"
              placeholder="SpO2 Oxygen (%) *"
              value={spo2}
              onChange={(e) => setSpo2(e.target.value ? Number(e.target.value) : '')}
              required
              style={{ backgroundColor: '#1e293b', border: '1px solid #334155', color: '#fff', padding: '0.6rem', borderRadius: '0.375rem', outline: 'none' }}
            />
          </div>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <input
              type="text"
              placeholder="Symptoms (e.g. Chest pain, Shortness of breath, Fever)"
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              style={{ flex: 1, backgroundColor: '#1e293b', border: '1px solid #334155', color: '#fff', padding: '0.6rem', borderRadius: '0.375rem', outline: 'none' }}
            />
            <button
              type="submit"
              style={{ backgroundColor: '#ef4444', color: '#fff', border: 'none', padding: '0.6rem 1.25rem', borderRadius: '0.375rem', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.25rem' }}
            >
              <Plus size={18} /> Analyze & Triage
            </button>
          </div>
        </form>

        {/* Search */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', backgroundColor: '#0f172a', border: '1px solid #1e293b', padding: '0.5rem 1rem', borderRadius: '0.5rem', marginBottom: '1rem' }}>
          <Search size={18} color="#64748b" />
          <input
            type="text"
            placeholder="Search patient by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ backgroundColor: 'transparent', border: 'none', color: '#fff', outline: 'none', width: '100%' }}
          />
        </div>

        {/* Patients List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {filteredPatients.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem', color: '#64748b', border: '2px dashed #1e293b', borderRadius: '0.75rem' }}>
              No patient records found. Register a new patient above to run analysis!
            </div>
          ) : (
            filteredPatients.map((p) => (
              <div
                key={p.id}
                style={{
                  backgroundColor: '#0f172a',
                  border: '1px solid #1e293b',
                  borderLeft: `5px solid ${p.riskLevel === 'Critical' ? '#ef4444' : p.riskLevel === 'Urgent' ? '#f59e0b' : '#10b981'}`,
                  borderRadius: '0.5rem',
                  padding: '1rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1rem',
                }}
              >
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.25rem' }}>
                    <h4 style={{ fontSize: '1.125rem', fontWeight: 'bold' }}>{p.name}</h4>
                    <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Age: {p.age}</span>
                    <span style={{
                      fontSize: '0.75rem',
                      fontWeight: 'bold',
                      padding: '0.15rem 0.5rem',
                      borderRadius: '0.25rem',
                      backgroundColor: p.riskLevel === 'Critical' ? '#450a0a' : p.riskLevel === 'Urgent' ? '#451a03' : '#064e3b',
                      color: p.riskLevel === 'Critical' ? '#fca5a5' : p.riskLevel === 'Urgent' ? '#fcd34d' : '#6ee7b7',
                      border: `1px solid ${p.riskLevel === 'Critical' ? '#991b1b' : p.riskLevel === 'Urgent' ? '#78350f' : '#065f46'}`
                    }}>
                      {p.riskLevel} Risk
                    </span>
                  </div>

                  <p style={{ fontSize: '0.875rem', color: '#cbd5e1', marginBottom: '0.5rem' }}>
                    <strong>Symptoms:</strong> {p.symptoms}
                  </p>

                  <div style={{ display: 'flex', gap: '1rem', fontSize: '0.8rem', color: '#94a3b8' }}>
                    <span>💓 HR: <strong style={{ color: p.heartRate > 100 || p.heartRate < 50 ? '#f87171' : '#fff' }}>{p.heartRate} BPM</strong></span>
                    <span>🩸 BP: <strong>{p.bpSystolic} mmHg</strong></span>
                    <span>🫁 SpO2: <strong style={{ color: p.spo2 < 92 ? '#f87171' : '#fff' }}>{p.spo2}%</strong></span>
                    <span>🕒 {p.addedAt}</span>
                  </div>

                  <div style={{ marginTop: '0.5rem', fontSize: '0.8rem', color: p.riskLevel === 'Critical' ? '#fca5a5' : '#94a3b8', fontStyle: 'italic' }}>
                    💡 <strong>Action:</strong> {p.recommendedAction}
                  </div>
                </div>

                <button onClick={() => deletePatient(p.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444' }}>
                  <Trash2 size={20} />
                </button>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}