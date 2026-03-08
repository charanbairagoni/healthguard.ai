'use client'

import { useState } from 'react'
import Header from '../../components/header'

// Mock data for demonstration
const mockData = {
  states: ['Maharashtra', 'Karnataka', 'Tamil Nadu', 'Delhi', 'Uttar Pradesh'],
  districts: {
    'Maharashtra': ['Mumbai', 'Pune', 'Nagpur', 'Thane'],
    'Karnataka': ['Bangalore', 'Mysore', 'Mangalore', 'Hubli'],
    'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli'],
    'Delhi': ['New Delhi', 'North Delhi', 'South Delhi', 'East Delhi'],
    'Uttar Pradesh': ['Lucknow', 'Kanpur', 'Agra', 'Varanasi']
  },
  hospitals: {
    'Mumbai': ['Lilavati Hospital', 'Kokilaben Dhirubhai Ambani Hospital', 'Jaslok Hospital'],
    'Pune': ['Ruby Hall Clinic', 'Sahyadri Hospital', 'Deenanath Mangeshkar Hospital'],
    'Nagpur': ['Orange City Hospital', 'Kingsway Hospital', 'Care Hospital'],
    'Thane': ['Jupiter Hospital', 'Hiranandani Hospital', 'Thane Civil Hospital'],
    'Bangalore': ['Manipal Hospital', 'Apollo Hospital', 'Fortis Hospital'],
    'Mysore': ['Columbia Asia Hospital', 'K R Hospital', 'JSS Hospital'],
    'Mangalore': ['KMC Hospital', 'Unity Health Complex', 'A J Hospital'],
    'Hubli': ['HCG NMR Cancer Centre', 'Sanjay Gandhi Hospital', 'SDMHospital'],
    'Chennai': ['Apollo Hospitals', 'Global Health City', 'MIOT International'],
    'Coimbatore': ['G Kuppuswamy Naidu Memorial Hospital', 'PSG Hospitals', 'Sri Ramakrishna Hospital'],
    'Madurai': ['Meenakshi Mission Hospital', 'Apollo Speciality Hospital', 'Velammal Medical College Hospital'],
    'Tiruchirappalli': ['Kauvery Hospital', 'G V N Hospital', 'Dhanalakshmi Srinivasan Medical College'],
    'New Delhi': ['All India Institute of Medical Sciences', 'Max Super Speciality Hospital', 'Fortis Escorts Heart Institute'],
    'North Delhi': ['Rajiv Gandhi Cancer Institute', 'Batra Hospital', 'Sir Ganga Ram Hospital'],
    'South Delhi': ['Indraprastha Apollo Hospital', 'Medanta - The Medicity', 'BLK Super Speciality Hospital'],
    'East Delhi': ['Pushpawati Singhania Research Institute', 'Max Hospital', 'Primus Super Speciality Hospital'],
    'Lucknow': ['Sahara Hospital', 'Medanta Lucknow', 'Apollo Medics Super Speciality Hospital'],
    'Kanpur': ['Rama Medical College Hospital', 'Regency Hospital', 'Apollo Spectra Hospitals'],
    'Agra': ['Pushpanjali Hospital', 'Sarvodaya Hospital', 'Global Rainbow Healthcare'],
    'Varanasi': ['Heritage Hospitals', 'Varanasi Hospital', 'Sir Sunder Lal Hospital']
  },
  doctors: {
    'Lilavati Hospital': ['Dr. Rajesh Sharma (Cardiology)', 'Dr. Priya Patel (Neurology)', 'Dr. Amit Kumar (Orthopedics)'],
    'Kokilaben Dhirubhai Ambani Hospital': ['Dr. Sunita Rao (Oncology)', 'Dr. Vikram Singh (Pediatrics)', 'Dr. Meera Joshi (Gynecology)'],
    'Jaslok Hospital': ['Dr. Anil Gupta (Urology)', 'Dr. Kavita Desai (Dermatology)', 'Dr. Ramesh Iyer (Psychiatry)'],
    'Ruby Hall Clinic': ['Dr. Suresh Nair (Endocrinology)', 'Dr. Pooja Reddy (Ophthalmology)', 'Dr. Manoj Tiwari (ENT)'],
    'Sahyadri Hospital': ['Dr. Aruna Kulkarni (Radiology)', 'Dr. Vijay Hegde (Surgery)', 'Dr. Nandini Shah (Internal Medicine)'],
    'Deenanath Mangeshkar Hospital': ['Dr. Prakash Kulkarni (Nephrology)', 'Dr. Shalini Rao (Pulmonology)', 'Dr. Rohit Jain (Rheumatology)'],
    'Orange City Hospital': ['Dr. Deepak Agrawal (Gastroenterology)', 'Dr. Neha Singh (Pathology)', 'Dr. Karan Mehta (Emergency Medicine)'],
    'Kingsway Hospital': ['Dr. Rajendra Prasad (Sports Medicine)', 'Dr. Anjali Sharma (Trauma Surgery)', 'Dr. Vikrant Gupta (Vascular Surgery)'],
    'Care Hospital': ['Dr. Madhavi Lall (Critical Care)', 'Dr. Sanjay Kumar (Palliative Care)', 'Dr. Ritu Agarwal (Addiction Medicine)'],
    'Jupiter Hospital': ['Dr. Pradeep Bhosale (Family Medicine)', 'Dr. Sneha Deshmukh (Anesthesiology)', 'Dr. Abhay Kulkarni (Plastic Surgery)'],
    'Hiranandani Hospital': ['Dr. Rohini Sharma (Obstetrics)', 'Dr. Mahesh Joshi (Infectious Disease)', 'Dr. Kiran Rao (Thoracic Surgery)'],
    'Thane Civil Hospital': ['Dr. Sandeep Agarwal (Pain Management)', 'Dr. Priyanka Singh (Hematology)', 'Dr. Arvind Kumar (Otolaryngology)'],
    'Manipal Hospital': ['Dr. Ravi Shankar (Cardiology)', 'Dr. Lakshmi Iyer (Neurology)', 'Dr. Suresh Babu (Orthopedics)'],
    'Apollo Hospital': ['Dr. Meenakshi Rao (Oncology)', 'Dr. Vijay Kumar (Pediatrics)', 'Dr. Anitha Reddy (Gynecology)'],
    'Fortis Hospital': ['Dr. Rajan Gupta (Urology)', 'Dr. Priya Sharma (Dermatology)', 'Dr. Manoj Singh (Psychiatry)'],
    'Columbia Asia Hospital': ['Dr. Arjun Nair (Endocrinology)', 'Dr. Kavitha Menon (Ophthalmology)', 'Dr. Sandeep Rao (ENT)'],
    'K R Hospital': ['Dr. Nandita Kumar (Radiology)', 'Dr. Prakash Hegde (Surgery)', 'Dr. Shobha Desai (Internal Medicine)'],
    'JSS Hospital': ['Dr. Ravi Kumar (Nephrology)', 'Dr. Meera Iyer (Pulmonology)', 'Dr. Vijay Singh (Rheumatology)'],
    'KMC Hospital': ['Dr. Anjali Rao (Gastroenterology)', 'Dr. Suresh Kumar (Pathology)', 'Dr. Priya Jain (Emergency Medicine)'],
    'Unity Health Complex': ['Dr. Vikram Sharma (Sports Medicine)', 'Dr. Neha Patel (Trauma Surgery)', 'Dr. Rohit Kumar (Vascular Surgery)'],
    'A J Hospital': ['Dr. Madhavi Singh (Critical Care)', 'Dr. Sanjay Rao (Palliative Care)', 'Dr. Ritu Sharma (Addiction Medicine)'],
    'HCG NMR Cancer Centre': ['Dr. Prakash Agarwal (Family Medicine)', 'Dr. Sneha Kumar (Anesthesiology)', 'Dr. Abhay Singh (Plastic Surgery)'],
    'Sanjay Gandhi Hospital': ['Dr. Rohini Patel (Obstetrics)', 'Dr. Mahesh Kumar (Infectious Disease)', 'Dr. Kiran Sharma (Thoracic Surgery)'],
    'SDMHospital': ['Dr. Sandeep Rao (Pain Management)', 'Dr. Priyanka Kumar (Hematology)', 'Dr. Arvind Sharma (Otolaryngology)'],
    'Apollo Hospitals': ['Dr. Ravi Gupta (Cardiology)', 'Dr. Lakshmi Sharma (Neurology)', 'Dr. Suresh Rao (Orthopedics)'],
    'Global Health City': ['Dr. Meenakshi Kumar (Oncology)', 'Dr. Vijay Sharma (Pediatrics)', 'Dr. Anitha Singh (Gynecology)'],
    'MIOT International': ['Dr. Rajan Rao (Urology)', 'Dr. Priya Kumar (Dermatology)', 'Dr. Manoj Patel (Psychiatry)'],
    'G Kuppuswamy Naidu Memorial Hospital': ['Dr. Arjun Kumar (Endocrinology)', 'Dr. Kavitha Rao (Ophthalmology)', 'Dr. Sandeep Singh (ENT)'],
    'PSG Hospitals': ['Dr. Nandita Sharma (Radiology)', 'Dr. Prakash Kumar (Surgery)', 'Dr. Shobha Rao (Internal Medicine)'],
    'Sri Ramakrishna Hospital': ['Dr. Ravi Singh (Nephrology)', 'Dr. Meera Sharma (Pulmonology)', 'Dr. Vijay Rao (Rheumatology)'],
    'Meenakshi Mission Hospital': ['Dr. Anjali Kumar (Gastroenterology)', 'Dr. Suresh Sharma (Pathology)', 'Dr. Priya Rao (Emergency Medicine)'],
    'Apollo Speciality Hospital': ['Dr. Vikram Kumar (Sports Medicine)', 'Dr. Neha Sharma (Trauma Surgery)', 'Dr. Rohit Singh (Vascular Surgery)'],
    'Velammal Medical College Hospital': ['Dr. Madhavi Rao (Critical Care)', 'Dr. Sanjay Kumar (Palliative Care)', 'Dr. Ritu Patel (Addiction Medicine)'],
    'Kauvery Hospital': ['Dr. Prakash Sharma (Family Medicine)', 'Dr. Sneha Rao (Anesthesiology)', 'Dr. Abhay Kumar (Plastic Surgery)'],
    'G V N Hospital': ['Dr. Rohini Kumar (Obstetrics)', 'Dr. Mahesh Sharma (Infectious Disease)', 'Dr. Kiran Singh (Thoracic Surgery)'],
    'Dhanalakshmi Srinivasan Medical College': ['Dr. Sandeep Kumar (Pain Management)', 'Dr. Priyanka Sharma (Hematology)', 'Dr. Arvind Rao (Otolaryngology)'],
    'All India Institute of Medical Sciences': ['Dr. Ravi Patel (Cardiology)', 'Dr. Lakshmi Kumar (Neurology)', 'Dr. Suresh Singh (Orthopedics)'],
    'Max Super Speciality Hospital': ['Dr. Meenakshi Sharma (Oncology)', 'Dr. Vijay Rao (Pediatrics)', 'Dr. Anitha Kumar (Gynecology)'],
    'Fortis Escorts Heart Institute': ['Dr. Rajan Kumar (Urology)', 'Dr. Priya Sharma (Dermatology)', 'Dr. Manoj Rao (Psychiatry)'],
    'Rajiv Gandhi Cancer Institute': ['Dr. Arjun Sharma (Endocrinology)', 'Dr. Kavitha Kumar (Ophthalmology)', 'Dr. Sandeep Patel (ENT)'],
    'Batra Hospital': ['Dr. Nandita Rao (Radiology)', 'Dr. Prakash Sharma (Surgery)', 'Dr. Shobha Kumar (Internal Medicine)'],
    'Sir Ganga Ram Hospital': ['Dr. Ravi Rao (Nephrology)', 'Dr. Meera Kumar (Pulmonology)', 'Dr. Vijay Singh (Rheumatology)'],
    'Indraprastha Apollo Hospital': ['Dr. Anjali Sharma (Gastroenterology)', 'Dr. Suresh Kumar (Pathology)', 'Dr. Priya Singh (Emergency Medicine)'],
    'Medanta - The Medicity': ['Dr. Vikram Sharma (Sports Medicine)', 'Dr. Neha Kumar (Trauma Surgery)', 'Dr. Rohit Rao (Vascular Surgery)'],
    'BLK Super Speciality Hospital': ['Dr. Madhavi Kumar (Critical Care)', 'Dr. Sanjay Sharma (Palliative Care)', 'Dr. Ritu Singh (Addiction Medicine)'],
    'Pushpawati Singhania Research Institute': ['Dr. Prakash Kumar (Family Medicine)', 'Dr. Sneha Sharma (Anesthesiology)', 'Dr. Abhay Rao (Plastic Surgery)'],
    'Max Hospital': ['Dr. Rohini Sharma (Obstetrics)', 'Dr. Mahesh Kumar (Infectious Disease)', 'Dr. Kiran Patel (Thoracic Surgery)'],
    'Primus Super Speciality Hospital': ['Dr. Sandeep Sharma (Pain Management)', 'Dr. Priyanka Kumar (Hematology)', 'Dr. Arvind Singh (Otolaryngology)'],
    'Sahara Hospital': ['Dr. Ravi Kumar (Cardiology)', 'Dr. Lakshmi Sharma (Neurology)', 'Dr. Suresh Patel (Orthopedics)'],
    'Medanta Lucknow': ['Dr. Meenakshi Rao (Oncology)', 'Dr. Vijay Kumar (Pediatrics)', 'Dr. Anitha Sharma (Gynecology)'],
    'Apollo Medics Super Speciality Hospital': ['Dr. Rajan Sharma (Urology)', 'Dr. Priya Kumar (Dermatology)', 'Dr. Manoj Singh (Psychiatry)'],
    'Rama Medical College Hospital': ['Dr. Arjun Kumar (Endocrinology)', 'Dr. Kavitha Sharma (Ophthalmology)', 'Dr. Sandeep Rao (ENT)'],
    'Regency Hospital': ['Dr. Nandita Kumar (Radiology)', 'Dr. Prakash Rao (Surgery)', 'Dr. Shobha Sharma (Internal Medicine)'],
    'Apollo Spectra Hospitals': ['Dr. Ravi Sharma (Nephrology)', 'Dr. Meera Rao (Pulmonology)', 'Dr. Vijay Kumar (Rheumatology)'],
    'Pushpanjali Hospital': ['Dr. Anjali Kumar (Gastroenterology)', 'Dr. Suresh Sharma (Pathology)', 'Dr. Priya Patel (Emergency Medicine)'],
    'Sarvodaya Hospital': ['Dr. Vikram Rao (Sports Medicine)', 'Dr. Neha Sharma (Trauma Surgery)', 'Dr. Rohit Kumar (Vascular Surgery)'],
    'Global Rainbow Healthcare': ['Dr. Madhavi Sharma (Critical Care)', 'Dr. Sanjay Kumar (Palliative Care)', 'Dr. Ritu Rao (Addiction Medicine)'],
    'Heritage Hospitals': ['Dr. Prakash Sharma (Family Medicine)', 'Dr. Sneha Kumar (Anesthesiology)', 'Dr. Abhay Singh (Plastic Surgery)'],
    'Varanasi Hospital': ['Dr. Rohini Kumar (Obstetrics)', 'Dr. Mahesh Sharma (Infectious Disease)', 'Dr. Kiran Rao (Thoracic Surgery)'],
    'Sir Sunder Lal Hospital': ['Dr. Sandeep Kumar (Pain Management)', 'Dr. Priyanka Sharma (Hematology)', 'Dr. Arvind Patel (Otolaryngology)']
  }
}

export default function AppointmentPage() {
  const [selectedState, setSelectedState] = useState('')
  const [selectedDistrict, setSelectedDistrict] = useState('')
  const [selectedHospital, setSelectedHospital] = useState('')
  const [selectedDoctor, setSelectedDoctor] = useState('')
  const [appointmentDate, setAppointmentDate] = useState('')
  const [appointmentTime, setAppointmentTime] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleStateChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const state = e.target.value
    setSelectedState(state)
    setSelectedDistrict('')
    setSelectedHospital('')
    setSelectedDoctor('')
  }

  const handleDistrictChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const district = e.target.value
    setSelectedDistrict(district)
    setSelectedHospital('')
    setSelectedDoctor('')
  }

  const handleHospitalChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const hospital = e.target.value
    setSelectedHospital(hospital)
    setSelectedDoctor('')
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (selectedState && selectedDistrict && selectedHospital && selectedDoctor && appointmentDate && appointmentTime) {
      // In a real app, send to backend
      console.log('Appointment booked:', {
        state: selectedState,
        district: selectedDistrict,
        hospital: selectedHospital,
        doctor: selectedDoctor,
        date: appointmentDate,
        time: appointmentTime
      })
      setSubmitted(true)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20 px-4 max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8">Book an Appointment</h1>
        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">State</label>
              <select
                value={selectedState}
                onChange={handleStateChange}
                className="w-full p-2 border border-gray-300 rounded-lg"
                required
              >
                <option value="">Select State</option>
                {mockData.states.map(state => (
                  <option key={state} value={state}>{state}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">District</label>
              <select
                value={selectedDistrict}
                onChange={handleDistrictChange}
                className="w-full p-2 border border-gray-300 rounded-lg"
                disabled={!selectedState}
                required
              >
                <option value="">Select District</option>
                {selectedState && mockData.districts[selectedState as keyof typeof mockData.districts]?.map(district => (
                  <option key={district} value={district}>{district}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Hospital</label>
              <select
                value={selectedHospital}
                onChange={handleHospitalChange}
                className="w-full p-2 border border-gray-300 rounded-lg"
                disabled={!selectedDistrict}
                required
              >
                <option value="">Select Hospital</option>
                {selectedDistrict && mockData.hospitals[selectedDistrict as keyof typeof mockData.hospitals]?.map(hospital => (
                  <option key={hospital} value={hospital}>{hospital}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Doctor</label>
              <select
                value={selectedDoctor}
                onChange={(e) => setSelectedDoctor(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-lg"
                disabled={!selectedHospital}
                required
              >
                <option value="">Select Doctor</option>
                {selectedHospital && mockData.doctors[selectedHospital as keyof typeof mockData.doctors]?.map(doctor => (
                  <option key={doctor} value={doctor}>{doctor}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Appointment Date</label>
              <input
                type="date"
                value={appointmentDate}
                onChange={(e) => setAppointmentDate(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-lg"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Appointment Time</label>
              <input
                type="time"
                value={appointmentTime}
                onChange={(e) => setAppointmentTime(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-lg"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-primary text-white py-2 px-4 rounded-lg hover:bg-primary/80 transition-colors"
            >
              Book Appointment
            </button>
          </form>
        ) : (
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4">Appointment Booked Successfully!</h2>
            <p>Details:</p>
            <ul className="text-left max-w-md mx-auto">
              <li>State: {selectedState}</li>
              <li>District: {selectedDistrict}</li>
              <li>Hospital: {selectedHospital}</li>
              <li>Doctor: {selectedDoctor}</li>
              <li>Date: {appointmentDate}</li>
              <li>Time: {appointmentTime}</li>
            </ul>
            <button
              onClick={() => setSubmitted(false)}
              className="mt-4 bg-secondary text-white py-2 px-4 rounded-lg hover:bg-secondary/80 transition-colors"
            >
              Book Another Appointment
            </button>
          </div>
        )}
      </main>
    </div>
  )
}