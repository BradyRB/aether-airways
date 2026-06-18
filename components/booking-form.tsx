"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarDays, CheckCircle2, Users } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { bookingCabins, destinations } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FieldError, Input, Select } from "@/components/ui/input";

const bookingSchema = z
  .object({
    from: z.string().min(2, "Enter a departure city."),
    to: z.string().min(2, "Select a destination."),
    departure: z.string().min(1, "Choose a departure date."),
    returnDate: z.string().min(1, "Choose a return date."),
    passengers: z.coerce
      .number()
      .int()
      .min(1, "At least one guest is required.")
      .max(8, "For larger parties, contact Aether Concierge."),
    cabin: z.enum(bookingCabins)
  })
  .refine((data) => new Date(data.returnDate) >= new Date(data.departure), {
    path: ["returnDate"],
    message: "Return date must be after departure."
  });

type BookingValues = z.infer<typeof bookingSchema>;
type BookingFormInput = z.input<typeof bookingSchema>;

export function BookingForm() {
  const [submitted, setSubmitted] = useState<BookingValues | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset
  } = useForm<BookingFormInput, undefined, BookingValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      from: "New York",
      to: "Kyoto, Japan",
      passengers: 2,
      cabin: "Business Class"
    }
  });

  function onSubmit(values: BookingValues) {
    setSubmitted(values);
    reset(values);
  }

  return (
    <Card className="p-5 sm:p-8">
      {submitted ? (
        <div
          className="mb-6 rounded-lg border border-gold-300 bg-gold-50 p-4 text-sm text-graphite"
          role="status"
        >
          <div className="flex gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-gold-700" />
            <div>
              <p className="font-semibold">Journey request received.</p>
              <p className="mt-1 text-muted-foreground">
                Aether Concierge will prepare options for {submitted.to} in{" "}
                {submitted.cabin}.
              </p>
            </div>
          </div>
        </div>
      ) : null}

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="grid gap-5 md:grid-cols-2">
          <label className="block">
            <span className="text-sm font-medium text-graphite">From</span>
            <Input
              className="mt-2"
              placeholder="Departure city"
              autoComplete="address-level2"
              {...register("from")}
            />
            <FieldError message={errors.from?.message} />
          </label>

          <label className="block">
            <span className="text-sm font-medium text-graphite">Destination</span>
            <Select className="mt-2" {...register("to")}>
              <option value="">Select a destination</option>
              {destinations.map((destination) => (
                <option
                  key={destination.slug}
                  value={`${destination.name}, ${destination.country}`}
                >
                  {destination.name}, {destination.country}
                </option>
              ))}
            </Select>
            <FieldError message={errors.to?.message} />
          </label>

          <label className="block">
            <span className="flex items-center gap-2 text-sm font-medium text-graphite">
              <CalendarDays className="h-4 w-4 text-gold-700" />
              Departure
            </span>
            <Input className="mt-2" type="date" {...register("departure")} />
            <FieldError message={errors.departure?.message} />
          </label>

          <label className="block">
            <span className="flex items-center gap-2 text-sm font-medium text-graphite">
              <CalendarDays className="h-4 w-4 text-gold-700" />
              Return
            </span>
            <Input className="mt-2" type="date" {...register("returnDate")} />
            <FieldError message={errors.returnDate?.message} />
          </label>

          <label className="block">
            <span className="flex items-center gap-2 text-sm font-medium text-graphite">
              <Users className="h-4 w-4 text-gold-700" />
              Guests
            </span>
            <Input
              className="mt-2"
              type="number"
              min={1}
              max={8}
              {...register("passengers")}
            />
            <FieldError message={errors.passengers?.message} />
          </label>

          <label className="block">
            <span className="text-sm font-medium text-graphite">Cabin</span>
            <Select className="mt-2" {...register("cabin")}>
              {bookingCabins.map((cabin) => (
                <option key={cabin} value={cabin}>
                  {cabin}
                </option>
              ))}
            </Select>
            <FieldError message={errors.cabin?.message} />
          </label>
        </div>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm leading-6 text-muted-foreground">
            This concept simulates a concierge request. No payment or account is
            required.
          </p>
          <Button type="submit" size="lg" disabled={isSubmitting}>
            Request Itinerary
          </Button>
        </div>
      </form>
    </Card>
  );
}
