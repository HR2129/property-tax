import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

// Mock data - replace with your actual data source
const PRABHAG_OPTIONS = [
  { id: "prabhag1", name: "Prabhag 1" },
  { id: "prabhag2", name: "Prabhag 2" },
  { id: "prabhag3", name: "Prabhag 3" },
]

const ZONE_BY_PRABHAG = {
  prabhag1: [
    { id: "zone1", name: "Zone A" },
    { id: "zone2", name: "Zone B" },
  ],
  prabhag2: [
    { id: "zone3", name: "Zone C" },
    { id: "zone4", name: "Zone D" },
  ],
  prabhag3: [
    { id: "zone5", name: "Zone E" },
    { id: "zone6", name: "Zone F" },
  ],
}

const SECTOR_BY_PRABHAG_ZONE = {
  "prabhag1-zone1": [
    { id: "sector1", name: "Sector 1" },
    { id: "sector2", name: "Sector 2" },
  ],
  "prabhag1-zone2": [
    { id: "sector3", name: "Sector 3" },
    { id: "sector4", name: "Sector 4" },
  ],
  "prabhag2-zone3": [
    { id: "sector5", name: "Sector 5" },
    { id: "sector6", name: "Sector 6" },
  ],
  "prabhag2-zone4": [
    { id: "sector7", name: "Sector 7" },
    { id: "sector8", name: "Sector 8" },
  ],
  "prabhag3-zone5": [
    { id: "sector9", name: "Sector 9" },
    { id: "sector10", name: "Sector 10" },
  ],
  "prabhag3-zone6": [
    { id: "sector11", name: "Sector 11" },
    { id: "sector12", name: "Sector 12" },
  ],
}

export default function AssessmentForm() {
  const [assessmentType] = useState("standard_rent")
  const [propertyType, setPropertyType] = useState("new_property")
  const [prabhag, setPrabhag] = useState("")
  const [zone, setZone] = useState("")
  const [sector, setSector] = useState("")
  const [propertyNo, setPropertyNo] = useState("")

  const [formData, setFormData] = useState({
    landOwnerName: "",
    structureOwnerName: "",
    structureName: "",
    inspectionDate: "",
    holderName: "",
    lesseeName: "",
    ctsNo: "",
    tikaNo: "",
    houseNo: "",
    address: "",
    email: "",
    mobileNo: "",
    buildingName: "",
    wingName: "",
    authorityName: "",
    authorityMobileNo: "",
    designation: "",
    demandNo: "",
    vPNo: "",
    date1: "",
    ccNo: "",
    date2: "",
    ocNo: "",
    date3: "",
    remark: "",
    propertyType: "TA - AUTHORIZED",
    consulType: "",
    strucType: "",
    strucTypeText: "",
    propOwnership: "",
    constrZone: "",
    propImage: null,
    fromDate: "01-04-2025",
    toDate: "31-03-2026",
    factorType: "",
    purpose: "Normal",
  })

  const availableZones = prabhag ? ZONE_BY_PRABHAG[prabhag] || [] : []

  const availableSectors =
    prabhag && zone ? SECTOR_BY_PRABHAG_ZONE[`${prabhag}-${zone}`] || [] : []

  const handlePrabhagChange = (value) => {
    setPrabhag(value)
    setZone("")
    setSector("")
  }

  const handleZoneChange = (value) => {
    setZone(value)
    setSector("")
  }

  const handlePropertyTypeChange = (value) => {
    setPropertyType(value)
    // Reset property number when changing property type
    if (value === "new_property") {
      setPropertyNo("")
    }
  }

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleImageChange = (e) => {
    const file = e.target.files?.[0]
    handleInputChange("propImage", file)
  }

  const handleSave = () => {
    console.log("Form Data:", {
      assessmentType,
      propertyType,
      prabhag,
      zone,
      sector,
      propertyNo,
      ...formData,
    })
    // Add your save logic here
  }

  const isPropertyNoDisabled = propertyType === "new_property"

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Assessment Module – Entry Screen for Standard Rent</h1>
        </div>

        {/* Top Section - Assessment Type and Location */}
        <Card className="mb-6 border-0 shadow-md">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Left Column */}
              <div className="space-y-4">
                {/* Assessment Type */}
                <div className="flex items-center gap-2">
                  <Label className="font-semibold text-gray-700 min-w-fit">Assessment Type:</Label>
                  <div className="text-sm font-medium text-gray-900">Standard Rent</div>
                </div>

                {/* Prabhag Dropdown */}
                <div className="flex items-center gap-2">
                  <Label className="font-semibold text-gray-700 min-w-fit">
                    Prabhag<span className="text-red-500">*</span>:
                  </Label>
                  <Select value={prabhag} onValueChange={handlePrabhagChange}>
                    <SelectTrigger className="w-48 bg-white border-gray-300">
                      <SelectValue placeholder="-- Select Option --" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="default">-- Select Option --</SelectItem>
                      {PRABHAG_OPTIONS.map((option) => (
                        <SelectItem key={option.id} value={option.id}>
                          {option.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-4">
                {/* Property Type Radio Buttons */}
                <div>
                  <Label className="font-semibold text-gray-700 block mb-3">
                    Property Type<span className="text-red-500">*</span>:
                  </Label>
                  <RadioGroup value={propertyType} onValueChange={handlePropertyTypeChange}>
                    <div className="flex flex-wrap gap-4">
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="new_property" id="new_property" />
                        <Label htmlFor="new_property" className="cursor-pointer">
                          New Property
                        </Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="existing_property" id="existing_property" />
                        <Label htmlFor="existing_property" className="cursor-pointer">
                          Existing Property
                        </Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="existing_with_subcode" id="existing_with_subcode" />
                        <Label htmlFor="existing_with_subcode" className="cursor-pointer">
                          Existing Property With SubCode
                        </Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="vadhvi_property" id="vadhvi_property" />
                        <Label htmlFor="vadhvi_property" className="cursor-pointer">
                          Vadhvi Property
                        </Label>
                      </div>
                    </div>
                  </RadioGroup>
                </div>
              </div>
            </div>

            {/* Second Row - Zone, Sector, Property No, Search */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mt-6 pt-6 border-t">
              <div>
                <Label className="font-semibold text-gray-700 block mb-2">
                  Zone<span className="text-red-500">*</span>:
                </Label>
                <Select value={zone} onValueChange={handleZoneChange} disabled={!prabhag}>
                  <SelectTrigger className="bg-white border-gray-300">
                    <SelectValue placeholder="-- Select --" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="default">-- Select --</SelectItem>
                    {availableZones.map((option) => (
                      <SelectItem key={option.id} value={option.id}>
                        {option.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="font-semibold text-gray-700 block mb-2">
                  Sector<span className="text-red-500">*</span>:
                </Label>
                <Select value={sector} onValueChange={setSector} disabled={!prabhag || !zone}>
                  <SelectTrigger className="bg-white border-gray-300">
                    <SelectValue placeholder="-- Select --" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="default">-- Select --</SelectItem>
                    {availableSectors.map((option) => (
                      <SelectItem key={option.id} value={option.id}>
                        {option.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="font-semibold text-gray-700 block mb-2">Property No:</Label>
                <Input
                  type="text"
                  value={propertyNo}
                  onChange={(e) => setPropertyNo(e.target.value)}
                  disabled={isPropertyNoDisabled}
                  placeholder="Enter property number"
                  className={`bg-white border-gray-300 ${isPropertyNoDisabled ? "bg-gray-100 cursor-not-allowed" : ""}`}
                />
              </div>

              <div className="flex items-end">
                <Button className="w-full bg-teal-500 hover:bg-teal-600 text-white font-semibold py-2">Search</Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Main Form Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left and Center Columns - Property Info */}
          <div className="lg:col-span-2">
            <Card className="border-0 shadow-md">
              <CardHeader className="bg-teal-200 border-b">
                <CardTitle className="text-base font-bold text-gray-900">Property Info</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {/* Land Owner Name */}
                  <div>
                    <Label className="font-semibold text-gray-700 block mb-2">
                      Land Owner Name<span className="text-red-500">*</span>:
                    </Label>
                    <Input
                      type="text"
                      value={formData.landOwnerName}
                      onChange={(e) => handleInputChange("landOwnerName", e.target.value)}
                      className="bg-white border-gray-300"
                      placeholder="Enter land owner name"
                    />
                  </div>

                  {/* Structure Owner Name */}
                  <div>
                    <Label className="font-semibold text-gray-700 block mb-2">Structure Owner Name:</Label>
                    <Input
                      type="text"
                      value={formData.structureOwnerName}
                      onChange={(e) => handleInputChange("structureOwnerName", e.target.value)}
                      className="bg-white border-gray-300"
                      placeholder="Enter structure owner name"
                    />
                  </div>

                  {/* Structure Name and Inspection Date */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label className="font-semibold text-gray-700 block mb-2">Structure Name:</Label>
                      <Input
                        type="text"
                        value={formData.structureName}
                        onChange={(e) => handleInputChange("structureName", e.target.value)}
                        className="bg-white border-gray-300"
                        placeholder="Enter structure name"
                      />
                    </div>
                    <div>
                      <Label className="font-semibold text-gray-700 block mb-2">Inspection Date:</Label>
                      <Input
                        type="date"
                        value={formData.inspectionDate}
                        onChange={(e) => handleInputChange("inspectionDate", e.target.value)}
                        className="bg-white border-gray-300"
                      />
                    </div>
                  </div>

                  {/* Holder Name */}
                  <div>
                    <Label className="font-semibold text-gray-700 block mb-2">Holder Name:</Label>
                    <Input
                      type="text"
                      value={formData.holderName}
                      onChange={(e) => handleInputChange("holderName", e.target.value)}
                      className="bg-white border-gray-300"
                      placeholder="Enter holder name"
                    />
                  </div>

                  {/* Lessee Name */}
                  <div>
                    <Label className="font-semibold text-gray-700 block mb-2">Lessee Name:</Label>
                    <Input
                      type="text"
                      value={formData.lesseeName}
                      onChange={(e) => handleInputChange("lesseeName", e.target.value)}
                      className="bg-white border-gray-300"
                      placeholder="Enter lessee name"
                    />
                  </div>

                  {/* CTS NO, Tika No, House No */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label className="font-semibold text-gray-700 block mb-2">CTS NO:</Label>
                      <Input
                        type="text"
                        value={formData.ctsNo}
                        onChange={(e) => handleInputChange("ctsNo", e.target.value)}
                        className="bg-white border-gray-300"
                        placeholder="CTS No"
                      />
                    </div>
                    <div>
                      <Label className="font-semibold text-gray-700 block mb-2">Tika No:</Label>
                      <Input
                        type="text"
                        value={formData.tikaNo}
                        onChange={(e) => handleInputChange("tikaNo", e.target.value)}
                        className="bg-white border-gray-300"
                        placeholder="Tika No"
                      />
                    </div>
                    <div>
                      <Label className="font-semibold text-gray-700 block mb-2">House No:</Label>
                      <Input
                        type="text"
                        value={formData.houseNo}
                        onChange={(e) => handleInputChange("houseNo", e.target.value)}
                        className="bg-white border-gray-300"
                        placeholder="House No"
                      />
                    </div>
                  </div>

                  {/* Address */}
                  <div>
                    <Label className="font-semibold text-gray-700 block mb-2">
                      Address<span className="text-red-500">*</span>:
                    </Label>
                    <Input
                      type="text"
                      value={formData.address}
                      onChange={(e) => handleInputChange("address", e.target.value)}
                      className="bg-white border-gray-300"
                      placeholder="Enter address"
                    />
                  </div>

                  {/* Email and Mobile No */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label className="font-semibold text-gray-700 block mb-2">Email:</Label>
                      <Input
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        className="bg-white border-gray-300"
                        placeholder="Enter email"
                      />
                    </div>
                    <div>
                      <Label className="font-semibold text-gray-700 block mb-2">Mobile No:</Label>
                      <Input
                        type="tel"
                        value={formData.mobileNo}
                        onChange={(e) => handleInputChange("mobileNo", e.target.value)}
                        className="bg-white border-gray-300"
                        placeholder="Enter mobile number"
                      />
                    </div>
                  </div>

                  {/* Building Name */}
                  <div>
                    <Label className="font-semibold text-gray-700 block mb-2">Building Name:</Label>
                    <Input
                      type="text"
                      value={formData.buildingName}
                      onChange={(e) => handleInputChange("buildingName", e.target.value)}
                      className="bg-white border-gray-300"
                      placeholder="Enter building name"
                    />
                  </div>

                  {/* Authority Name, Designation, and Wing Name */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label className="font-semibold text-gray-700 block mb-2">Authority Name:</Label>
                      <Input
                        type="text"
                        value={formData.authorityName}
                        onChange={(e) => handleInputChange("authorityName", e.target.value)}
                        className="bg-white border-gray-300"
                        placeholder="Authority Name"
                      />
                    </div>
                    <div>
                      <Label className="font-semibold text-gray-700 block mb-2">Designation:</Label>
                      <Input
                        type="text"
                        value={formData.designation}
                        onChange={(e) => handleInputChange("designation", e.target.value)}
                        className="bg-white border-gray-300"
                        placeholder="Designation"
                      />
                    </div>
                    <div>
                      <Label className="font-semibold text-gray-700 block mb-2">Wing Name:</Label>
                      <Input
                        type="text"
                        value={formData.wingName}
                        onChange={(e) => handleInputChange("wingName", e.target.value)}
                        className="bg-white border-gray-300"
                        placeholder="Wing Name"
                      />
                    </div>
                  </div>

                  {/* Authority Mobile, Demand No, Authority Mobile 2 */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label className="font-semibold text-gray-700 block mb-2">Mobile No:</Label>
                      <Input
                        type="tel"
                        value={formData.authorityMobileNo}
                        onChange={(e) => handleInputChange("authorityMobileNo", e.target.value)}
                        className="bg-white border-gray-300"
                        placeholder="Mobile No"
                      />
                    </div>
                    <div>
                      <Label className="font-semibold text-gray-700 block mb-2">Demand No:</Label>
                      <Input
                        type="text"
                        value={formData.demandNo}
                        onChange={(e) => handleInputChange("demandNo", e.target.value)}
                        className="bg-white border-gray-300"
                        placeholder="Demand No"
                      />
                    </div>
                    <div>
                      <Label className="font-semibold text-gray-700 block mb-2">Mobile No:</Label>
                      <Input type="tel" className="bg-white border-gray-300" placeholder="Mobile No" />
                    </div>
                  </div>

                  {/* V.P. No., C.C. No., O.C. No., and Dates */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label className="font-semibold text-gray-700 block mb-2">V.P. No.:</Label>
                      <Input
                        type="text"
                        value={formData.vPNo}
                        onChange={(e) => handleInputChange("vPNo", e.target.value)}
                        className="bg-white border-gray-300"
                        placeholder="V.P. No."
                      />
                    </div>
                    <div>
                      <Label className="font-semibold text-gray-700 block mb-2">Date:</Label>
                      <Input
                        type="date"
                        value={formData.date1}
                        onChange={(e) => handleInputChange("date1", e.target.value)}
                        className="bg-white border-gray-300"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label className="font-semibold text-gray-700 block mb-2">C.C. No.:</Label>
                      <Input
                        type="text"
                        value={formData.ccNo}
                        onChange={(e) => handleInputChange("ccNo", e.target.value)}
                        className="bg-white border-gray-300"
                        placeholder="C.C. No."
                      />
                    </div>
                    <div>
                      <Label className="font-semibold text-gray-700 block mb-2">Date:</Label>
                      <Input
                        type="date"
                        value={formData.date2}
                        onChange={(e) => handleInputChange("date2", e.target.value)}
                        className="bg-white border-gray-300"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label className="font-semibold text-gray-700 block mb-2">O.C. No.:</Label>
                      <Input
                        type="text"
                        value={formData.ocNo}
                        onChange={(e) => handleInputChange("ocNo", e.target.value)}
                        className="bg-white border-gray-300"
                        placeholder="O.C. No."
                      />
                    </div>
                    <div>
                      <Label className="font-semibold text-gray-700 block mb-2">Date:</Label>
                      <Input
                        type="date"
                        value={formData.date3}
                        onChange={(e) => handleInputChange("date3", e.target.value)}
                        className="bg-white border-gray-300"
                      />
                    </div>
                  </div>

                  {/* Remark */}
                  <div>
                    <Label className="font-semibold text-gray-700 block mb-2">Remark:</Label>
                    <Textarea
                      value={formData.remark}
                      onChange={(e) => handleInputChange("remark", e.target.value)}
                      className="bg-white border-gray-300"
                      placeholder="Enter remarks"
                      rows={3}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Property Detail Entry */}
          <div>
            <Card className="border-0 shadow-md">
              <CardHeader className="bg-gray-200 border-b">
                <CardTitle className="text-base font-bold text-gray-900">Property Detail Entry</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {/* Property Type */}
                  <div>
                    <Label className="font-semibold text-gray-700 block mb-2">
                      Property Type<span className="text-red-500">*</span>:
                    </Label>
                    <Select
                      value={formData.propertyType}
                      onValueChange={(value) => handleInputChange("propertyType", value)}
                    >
                      <SelectTrigger className="bg-white border-gray-300">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="TA - AUTHORIZED">TA - AUTHORIZED</SelectItem>
                        <SelectItem value="TA - UNAUTHORIZED">TA - UNAUTHORIZED</SelectItem>
                        <SelectItem value="RESIDENTIAL">RESIDENTIAL</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Consu. Type */}
                  <div>
                    <Label className="font-semibold text-gray-700 block mb-2">
                      Consu. Type<span className="text-red-500">*</span>:
                    </Label>
                    <Select
                      value={formData.consulType}
                      onValueChange={(value) => handleInputChange("consulType", value)}
                    >
                      <SelectTrigger className="bg-white border-gray-300">
                        <SelectValue placeholder="-- Select Option --" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="residential">Residential</SelectItem>
                        <SelectItem value="commercial">Commercial</SelectItem>
                        <SelectItem value="industrial">Industrial</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Struc. Type */}
                  <div>
                    <Label className="font-semibold text-gray-700 block mb-2">
                      Struc. Type<span className="text-red-500">*</span>:
                    </Label>
                    <Select value={formData.strucType} onValueChange={(value) => handleInputChange("strucType", value)}>
                      <SelectTrigger className="bg-white border-gray-300">
                        <SelectValue placeholder="-- Select Option --" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="type1">Type 1</SelectItem>
                        <SelectItem value="type2">Type 2</SelectItem>
                        <SelectItem value="type3">Type 3</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Struc. Type Text */}
                  <div>
                    <Label className="font-semibold text-gray-700 block mb-2">Struc. Type:</Label>
                    <Input
                      type="text"
                      value={formData.strucTypeText}
                      onChange={(e) => handleInputChange("strucTypeText", e.target.value)}
                      className="bg-white border-gray-300"
                      placeholder="Enter structure type"
                    />
                  </div>

                  {/* Prop. Ownership */}
                  <div>
                    <Label className="font-semibold text-gray-700 block mb-2">
                      Prop. Ownership<span className="text-red-500">*</span>:
                    </Label>
                    <Select
                      value={formData.propOwnership}
                      onValueChange={(value) => handleInputChange("propOwnership", value)}
                    >
                      <SelectTrigger className="bg-white border-gray-300">
                        <SelectValue placeholder="-- Select Option --" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="owned">Owned</SelectItem>
                        <SelectItem value="leased">Leased</SelectItem>
                        <SelectItem value="rented">Rented</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Constr. Zone */}
                  <div>
                    <Label className="font-semibold text-gray-700 block mb-2">
                      Constr. Zone<span className="text-red-500">*</span>:
                    </Label>
                    <Select
                      value={formData.constrZone}
                      onValueChange={(value) => handleInputChange("constrZone", value)}
                    >
                      <SelectTrigger className="bg-white border-gray-300">
                        <SelectValue placeholder="-- Select Option --" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="zone1">Zone 1</SelectItem>
                        <SelectItem value="zone2">Zone 2</SelectItem>
                        <SelectItem value="zone3">Zone 3</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Prop. Image */}
                  <div>
                    <Label className="font-semibold text-gray-700 block mb-2">Prop. Image:</Label>
                    <div className="flex items-center gap-2">
                      <input
                        type="file"
                        onChange={handleImageChange}
                        accept="image/*"
                        className="hidden"
                        id="image-input"
                      />
                      <label
                        htmlFor="image-input"
                        className="flex-1 px-4 py-2 bg-white border border-gray-300 rounded cursor-pointer hover:bg-gray-50 text-sm text-gray-700"
                      >
                        {formData.propImage ? formData.propImage.name : "Choose File"}
                      </label>
                      <span className="text-sm text-gray-500">No file chosen</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Assessment Period Section */}
        <Card className="mt-6 border-0 shadow-md">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
              <div>
                <Label className="font-semibold text-gray-700 block mb-2">ASSESSMENT PERIOD</Label>
              </div>
              <div>
                <Label className="font-semibold text-gray-700 block mb-2">
                  From Date<span className="text-red-500">*</span>:
                </Label>
                <Input
                  type="date"
                  value={formData.fromDate}
                  onChange={(e) => handleInputChange("fromDate", e.target.value)}
                  className="bg-white border-gray-300"
                />
              </div>
              <div>
                <Label className="font-semibold text-gray-700 block mb-2">
                  To Date<span className="text-red-500">*</span>:
                </Label>
                <Input
                  type="date"
                  value={formData.toDate}
                  onChange={(e) => handleInputChange("toDate", e.target.value)}
                  className="bg-white border-gray-300"
                />
              </div>
              <div>
                <Label className="font-semibold text-gray-700 block mb-2">
                  Factor Type<span className="text-red-500">*</span>:
                </Label>
                <Select value={formData.factorType} onValueChange={(value) => handleInputChange("factorType", value)}>
                  <SelectTrigger className="bg-white border-gray-300">
                    <SelectValue placeholder="-- Select Option --" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="type1">Type 1</SelectItem>
                    <SelectItem value="type2">Type 2</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4">
              <div></div>
              <div></div>
              <div></div>
              <div>
                <Label className="font-semibold text-gray-700 block mb-2">
                  Purpose<span className="text-red-500">*</span>:
                </Label>
                <Select value={formData.purpose} onValueChange={(value) => handleInputChange("purpose", value)}>
                  <SelectTrigger className="bg-white border-gray-300">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Normal">Normal</SelectItem>
                    <SelectItem value="Special">Special</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-wrap gap-4 justify-center lg:justify-start">
          <Button className="bg-teal-500 hover:bg-teal-600 text-white font-semibold px-8 py-2">Save & Continue</Button>
          <Button
            variant="outline"
            className="border-teal-500 text-teal-500 hover:bg-teal-50 font-semibold px-8 py-2 bg-transparent"
          >
            Save
          </Button>
          <Button
            variant="outline"
            className="border-gray-300 text-gray-700 hover:bg-gray-50 font-semibold px-8 py-2 bg-transparent"
          >
            Close
          </Button>
        </div>
      </div>
    </div>
  )
}
