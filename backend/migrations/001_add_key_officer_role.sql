-- Required for Key Office staff registration
ALTER TABLE users MODIFY COLUMN role ENUM(
  'admin',
  'proctor',
  'teacher',
  'student',
  'technician',
  'facility_manager',
  'key_officer'
) NOT NULL;
