import {createClient} from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'

const SupUrl = 'https://pheiyetdhtfoxrpxpexo.supabase.co'
const SupKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBoZWl5ZXRkaHRmb3hycHhwZXhvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI2NjU5MzksImV4cCI6MjA3ODI0MTkzOX0.00dB5mkSU2QZhzHrEKNN7APd7_iVhBnuWHBUfV8dfcs'

const Supabase = createClient(SupUrl,SupKey)

export default Supabase