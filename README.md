# GPTR Frontend (Next.js)

This is the **frontend dashboard** for GPTR — a web interface to explore model benchmarks, reports, and metrics visually.

Built with **Next.js (React)** and **TailwindCSS** for modern, fast, responsive design.


##  Features
- Dashboard for viewing model runs
- Filter results by provider/model/query
- Interactive “Read More / Read Less” toggles
- Clean gradient UI design
- Ready for Docker deployment


## Project Structure ( important parts)
```
app/
 ├── page.tsx           # Home page
 ├── dashboard/page.tsx # Dashboard
 ├── components/        # Reusable components
 ├──lib/api.ts          # for api calls
 ├──types/run.ts
```


