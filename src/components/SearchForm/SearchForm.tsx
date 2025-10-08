'use client'

import { useForm } from "react-hook-form"
import { Form, FormControl,FormField, FormItem, FormLabel } from "../ui/form"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select"
import { Input } from "../ui/input"
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover"
import { Button } from "../ui/button"
import { Calendar } from "../ui/calendar"
import { CalendarIcon } from "lucide-react"
import { format } from "date-fns"
import { cn } from "@/lib/utils"

const SearchForm = () => {
  const form = useForm()

  return (
    <div className="w-full grid items-end gap-4 rounded-lg bg-black sm:grid-cols-2 lg:grid-cols-4 p-6">
      <Form {...form}>
        
        <FormField
          control={form.control}
          name="property"
          render={({ field }) => {
            return (
              <FormItem>
                <FormLabel className="text-white">Property</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <SelectTrigger>
                    <SelectValue placeholder="type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value='buy'>Buy</SelectItem>
                    <SelectItem value='sell'>Sell</SelectItem>
                    <SelectItem value='rent'>Rent</SelectItem>
                  </SelectContent>
                </Select>
              </FormItem>
            )
          }}
        ></FormField>

        <FormField
          control={form.control}
          name="address"
          render={({ field }) => {
            return (
              <FormItem>
                <FormLabel className="text-white">Address</FormLabel>
                <Input className="bg-white"  placeholder="Search by address" {...field} />
              </FormItem>
            )
          }}
        ></FormField>

        <FormField
          control={form.control}
          name="dob"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel className="text-white">By/Sell Date</FormLabel>
              <Popover>
                <PopoverTrigger asChild>
                  <FormControl className="bg-white flex-1">
                    <Button
                      variant={"outline"}
                      className={cn(
                        "pl-3 text-left font-normal",
                        !field.value && "text-muted-foreground"
                      )}
                    >
                      {field.value ? (
                        format(field.value, "PPP")
                      ) : (
                        <span>Pick a date</span>
                      )}
                      <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                    </Button>
                  </FormControl>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={field.value}
                    onSelect={field.onChange}
                    disabled={(date) =>
                      date > new Date() || date < new Date("1900-01-01")
                    }
                    captionLayout="dropdown"
                  />
                </PopoverContent>
              </Popover>
            </FormItem>
          )}
        />

        <Button className="w-full h-10 bg-slate-800 hover:bg-slate-700">Search</Button>

      </Form>
    </div>
  )
}

export default SearchForm
